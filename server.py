import csv
import datetime
import io
import json
import math
import os
import threading
import time
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.parse import parse_qs, quote, urlencode, urlparse
from urllib.request import Request, urlopen


ROOT = Path(__file__).resolve().parent
FIRMS_API = "https://firms.modaps.eosdis.nasa.gov/api/area/csv"
ALLOWED_SOURCES = {
    "VIIRS_NOAA21_NRT",
    "VIIRS_NOAA20_NRT",
    "VIIRS_SNPP_NRT",
    "MODIS_NRT",
    "VIIRS_NOAA21_SP",
    "VIIRS_NOAA20_SP",
    "VIIRS_SNPP_SP",
    "MODIS_SP",
}
OVERPASS_API = "https://overpass.openstreetmap.fr/api/interpreter"
OSM_CACHE = {}
OSM_CACHE_LOCK = threading.Lock()


def parse_bbox(value):
    try:
        west, south, east, north = [float(part) for part in value.split(",")]
    except (TypeError, ValueError):
        raise ValueError("Map bounds must be four comma-separated numbers.")
    if not all(math.isfinite(part) for part in (west, south, east, north)):
        raise ValueError("Map bounds must be finite numbers.")
    if not (-180 <= west < east <= 180 and -90 <= south < north <= 90):
        raise ValueError("Map bounds are outside valid longitude/latitude ranges.")
    if (east - west) * (north - south) > 5000:
        raise ValueError("Zoom in to a smaller area before requesting hotspot data.")
    return west, south, east, north


def number_or_none(value):
    try:
        number = float(value)
        return number if math.isfinite(number) else None
    except (TypeError, ValueError):
        return None


def normalize_hotspot(row):
    values = {str(key or "").strip().lower(): str(value or "").strip() for key, value in row.items()}
    latitude = number_or_none(values.get("latitude"))
    longitude = number_or_none(values.get("longitude"))
    if latitude is None or longitude is None:
        return None
    time_value = values.get("acq_time", "")
    if time_value.isdigit():
        time_value = time_value.zfill(4)
        time_value = time_value[:2] + ":" + time_value[2:4]
    return {
        "latitude": latitude,
        "longitude": longitude,
        "confidence": values.get("confidence", ""),
        "frp": number_or_none(values.get("frp")),
        "brightness": number_or_none(
            values.get("bright_ti4")
            or values.get("brightness")
            or values.get("bright_t31")
        ),
        "acq_date": values.get("acq_date", ""),
        "acq_time": time_value,
        "daynight": values.get("daynight", ""),
        "satellite": values.get("satellite", ""),
        "instrument": values.get("instrument", ""),
        "type": values.get("type", ""),
    }


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def send_json(self, status, payload):
        body = json.dumps(payload).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        request = urlparse(self.path)
        if request.path == "/api/health":
            self.send_json(200, {
                "status": "ok",
                "firmsConfigured": bool(os.environ.get("FIRMS_MAP_KEY", "").strip()),
            })
            return
        if request.path == "/api/firms/hotspots":
            self.get_firms_hotspots(parse_qs(request.query))
            return
        if request.path == "/api/osm/industrial":
            self.get_osm_industrial(parse_qs(request.query))
            return
        if request.path.startswith("/api/"):
            self.send_json(404, {"error": "API route not found."})
            return
        super().do_GET()

    def get_firms_hotspots(self, query):
        map_key = os.environ.get("FIRMS_MAP_KEY", "").strip()
        if not map_key:
            self.send_json(503, {
                "error": "FIRMS is not configured. Set FIRMS_MAP_KEY on the server and restart it."
            })
            return
        source = query.get("source", ["VIIRS_NOAA21_NRT"])[0]
        if source not in ALLOWED_SOURCES:
            self.send_json(400, {"error": "Choose a supported VIIRS or MODIS FIRMS source."})
            return
        try:
            west, south, east, north = parse_bbox(query.get("bbox", [""])[0])
            days = int(query.get("days", ["1"])[0])
            if days not in (1, 2, 3, 4, 5):
                raise ValueError("Choose a date range from 1 to 5 days.")
            date_value = query.get("date", [""])[0].strip()
            if date_value:
                datetime.date.fromisoformat(date_value)
        except ValueError as error:
            self.send_json(400, {"error": str(error)})
            return

        bbox = ",".join(format(value, ".5f").rstrip("0").rstrip(".") for value in (west, south, east, north))
        parts = [
            FIRMS_API,
            quote(map_key, safe=""),
            quote(source, safe=""),
            quote(bbox, safe=",.-"),
            str(days),
        ]
        if date_value:
            parts.append(quote(date_value, safe="-"))
        request_url = "/".join(parts)
        request = Request(request_url, headers={
            "Accept": "text/csv",
            "User-Agent": "FIREGUARD local map viewer",
        })
        try:
            with urlopen(request, timeout=40) as response:
                csv_text = response.read().decode("utf-8-sig")
        except HTTPError as error:
            self.log_error("NASA FIRMS returned HTTP %s.", error.code)
            self.send_json(502, {
                "error": "NASA FIRMS rejected the request. Check the MAP_KEY, source, date, and area."
            })
            return
        except (URLError, TimeoutError, OSError) as error:
            self.log_error("NASA FIRMS connection failed (%s).", type(error).__name__)
            self.send_json(502, {"error": "NASA FIRMS could not be reached. Check the internet connection and retry."})
            return

        reader = csv.DictReader(io.StringIO(csv_text))
        if not reader.fieldnames or "latitude" not in {name.strip().lower() for name in reader.fieldnames}:
            self.send_json(502, {"error": "NASA FIRMS returned an unexpected response. Check the MAP_KEY and try again."})
            return
        hotspots = []
        for row in reader:
            point = normalize_hotspot(row)
            if point is not None:
                hotspots.append(point)
        self.send_json(200, {
            "source": source,
            "bbox": [west, south, east, north],
            "requestedDate": date_value or None,
            "days": days,
            "retrievedAt": datetime.datetime.now(datetime.timezone.utc).isoformat(),
            "count": len(hotspots),
            "hotspots": hotspots,
        })

    def get_osm_industrial(self, query):
        try:
            west, south, east, north = parse_bbox(query.get("bbox", [""])[0])
            if (east - west) * (north - south) > 100:
                raise ValueError("Zoom in to a city or industrial area to load mapped facilities.")
        except ValueError as error:
            self.send_json(400, {"error": str(error)})
            return

        bbox_key = tuple(round(value, 3) for value in (west, south, east, north))
        with OSM_CACHE_LOCK:
            cached = OSM_CACHE.get(bbox_key)
            if cached and time.time() - cached[0] < 600:
                self.send_json(200, cached[1])
                return

        bounds = "{},{},{},{}".format(south, west, north, east)
        query_text = (
            '[out:json][timeout:25];'
            '('
            'nwr["landuse"="industrial"]({});'
            'nwr["man_made"="works"]({});'
            'nwr["building"="industrial"]({});'
            ');out center tags;'
        ).format(bounds, bounds, bounds)
        request = Request(
            OVERPASS_API,
            data=urlencode({"data": query_text}).encode("utf-8"),
            headers={
                "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8",
                "User-Agent": "FIREGUARD local map viewer",
                "Accept": "application/json",
            },
        )
        try:
            with urlopen(request, timeout=35) as response:
                raw = response.read(5 * 1024 * 1024 + 1)
            if len(raw) > 5 * 1024 * 1024:
                self.send_json(502, {"error": "The industrial-area response was too large. Zoom in and retry."})
                return
            payload = json.loads(raw.decode("utf-8"))
        except HTTPError as error:
            self.log_error("OpenStreetMap query returned HTTP %s.", error.code)
            self.send_json(502, {"error": "OpenStreetMap data is temporarily unavailable. Retry later."})
            return
        except (URLError, TimeoutError, OSError, ValueError) as error:
            self.log_error("OpenStreetMap query failed (%s).", type(error).__name__)
            self.send_json(502, {"error": "OpenStreetMap data could not be loaded. Check the connection and retry."})
            return

        features = []
        for element in payload.get("elements", []):
            tags = element.get("tags", {})
            center = element.get("center", {})
            latitude = number_or_none(element.get("lat", center.get("lat")))
            longitude = number_or_none(element.get("lon", center.get("lon")))
            if latitude is None or longitude is None:
                continue
            name = tags.get("name") or tags.get("operator") or tags.get("industrial") or "Mapped industrial feature"
            feature_type = tags.get("man_made") or tags.get("landuse") or tags.get("building") or "industrial"
            feature_id = "{}-{}".format(element.get("type", "feature"), element.get("id", ""))
            features.append({
                "id": feature_id,
                "name": name,
                "type": feature_type,
                "latitude": latitude,
                "longitude": longitude,
            })
        result = {
            "count": len(features),
            "features": features,
            "bbox": [west, south, east, north],
            "retrievedAt": datetime.datetime.now(datetime.timezone.utc).isoformat(),
            "attribution": "© OpenStreetMap contributors",
        }
        with OSM_CACHE_LOCK:
            OSM_CACHE[bbox_key] = (time.time(), result)
        self.send_json(200, result)

    def log_error(self, message, value):
        self.log_message(message, value)


def main():
    port = int(os.environ.get("PORT", "8000"))
    server = ThreadingHTTPServer(("127.0.0.1", port), Handler)
    print("FIREGUARD local server: http://127.0.0.1:{}/".format(port))
    print("FIRMS data configured: {}".format(bool(os.environ.get("FIRMS_MAP_KEY", "").strip())))
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nStopping FIREGUARD local server.")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
