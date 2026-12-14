# FIREGUARD map data

The map uses:

- NASA FIRMS area data for satellite detections, confidence, fire radiative power, and historical queries.
- NASA GIBS for satellite imagery, VIIRS thermal-anomaly overlays, and annual MODIS land cover.
- OpenStreetMap for the street-map base and mapped industrial features loaded for the visible area.

The locally registered site markers and their sensor readings remain illustrative. FIRMS thermal detections are not confirmed industrial fires; OSM features can be incomplete and their locations approximate. The map's proximity screening is advisory only.

## Run locally

1. Request a free FIRMS MAP_KEY at [NASA FIRMS](https://firms.modaps.eosdis.nasa.gov/api/area/).
2. Open PowerShell in this folder and set the key for that terminal session:

   ```powershell
   $env:FIRMS_MAP_KEY = "YOUR_MAP_KEY"
   py server.py
   ```

3. Open [http://127.0.0.1:8000/live-monitoring.html](http://127.0.0.1:8000/live-monitoring.html). Do not open the page as a `file://` URL when querying FIRMS.

The server binds to localhost and reads the key from the environment; the key is not stored in the website or returned to the browser. Closing the PowerShell window stops the server and clears the session-scoped environment variable.

## Use the map

- Choose **NASA MODIS satellite imagery** or **OpenStreetMap streets** as the base map.
- Zoom into a city or industrial district, then choose **Load facilities for map area** to retrieve mapped industrial features. Toggle the OpenStreetMap industrial-feature layer in the map control.
- Toggle NASA VIIRS thermal anomalies, MODIS land cover (annual 2024), local illustrative sites, and FIRMS observations from the map layer control.
- Choose a FIRMS source, optional observation date, and 1–5 day range, then load detections for the current map bounds.
- Review the returned satellite confidence and advisory screening class. A priority review means high reported satellite confidence within 5 km of an OSM industrial feature in the loaded area. Other high-confidence or nearby detections are marked for review. These labels do not verify a fire or operating facility; proximity is not proof of cause.
- The archive timeline counts actual FIRMS records returned for the requested area and dates. Satellite products can have gaps and processing delays.

NASA FIRMS Area API requests require the MAP_KEY and support up to five days per request. OpenStreetMap industrial-feature requests use the public Overpass API and may be incomplete, rate limited, or temporarily unavailable. NASA GIBS imagery and map overlays are public services and may require an internet connection.
