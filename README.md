# FIREGUARD

FIREGUARD is a browser-only project built with HTML, CSS, JavaScript, Bootstrap, and Leaflet. Incident records and simulated site readings are saved in the current browser using local storage.

## Run

Open `index.html` in a browser, or use a static-file preview/hosting service such as the VS Code Live Server extension. No Python server or backend is included.

The map uses public OpenStreetMap tiles and NASA GIBS imagery/thermal-anomaly layers; an internet connection is required. The industrial-features layer queries the public OpenStreetMap Overpass service directly and may be rate limited.

Direct NASA FIRMS data queries are not included. They require a protected MAP_KEY and a server-side endpoint; placing that key in browser JavaScript would expose it. The NASA VIIRS thermal-anomaly layer remains available through the map controls. Satellite detections are not confirmed industrial fires, and local site markers and readings are illustrative.
