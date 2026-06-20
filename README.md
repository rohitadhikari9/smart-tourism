# Smart Tourism Map of Pokhara Metropolitan City 🗺️✨

An interactive, responsive Web GIS application designed for tourist exploration and spatial planning in **Pokhara Metropolitan City, Nepal**. The project provides a modern dashboard containing base maps, administrative boundaries, tourism points of interest, hotel/restaurant directory databases, hiking trails, search/filter systems, and advanced spatial tools utilizing **Turf.js**.

---

## 🚀 Key Features

* **Three Interactive Basemaps**: OpenStreetMap (OSM), Esri Satellite, and OpenTopoMap.
* **Administrative Boundary Overlays**:
  * Gandaki Province Boundary (Polygon)
  * Kaski District Boundary (Polygon)
  * Pokhara Metropolitan City Boundary (Polygon)
* **Five Point/Line layers**:
  * **Tourist Places**: 13 primary attractions (Phewa/Begnas lakes, Sarangkot, peace pagodas, caves, museum, Shiva statue).
  * **Heritage & Religious Sites**: Old Hindu temples and Tibetan Buddhist monasteries.
  * **Trekking Sites**: Detailed LineString trails (Sarangkot-Naudanda, Kahun Danda, Peace Pagoda forest trails).
  * **Hotels**: Major Lakeside and resort accommodations.
  * **Restaurants**: Renowned dining hubs around Lakeside.
* **Spatial Analysis Tools (Turf.js)**:
  1. **Buffer Analysis**: Generate 1 km and 2 km buffers around attractions to query and list nearby amenities (point-in-polygon & line containment checks).
  2. **Distance Measurement**: Calculate geodesic distances in kilometers between selected locations or arbitrary points clicked on the map.
  3. **Nearest Location Finder**: Locates the closest hotel or restaurant from a selected attraction, drawing a connecting line.
* **Advanced Attribute UI**:
  * Real-time autocomplete text search bar.
  * Checkbox filters for map layer visibility and directory accordions.
  * Category-wise accordion directories linking directly to map selection.
  * Custom detailed info panel with high-resolution Unsplash headers, descriptions, and facility grids.
* **Premium Theme Styling**: Glassmorphic panels, dark/light mode toggle, custom SVG circular pin markers, and a fully responsive grid.

---

## 📁 Project Directory Structure

```text
smart-tourism-pokhara/
├── backend/
│   ├── server.js            # Express server configuration
│   └── package.json         # Node metadata and dependencies
│
├── data/                    # GeoJSON database layer
│   ├── province_boundary.geojson
│   ├── district_boundary.geojson
│   ├── local_boundary.geojson
│   ├── tourist_places.geojson
│   ├── heritage_sites.geojson
│   ├── trekking_sites.geojson
│   ├── hotels.geojson
│   └── restaurants.geojson
│
├── frontend/
│   ├── index.html           # Main GIS portal layout
│   ├── css/
│   │   └── style.css        # Glassmorphic dark/light styles
│   └── js/
│       ├── basemaps.js      # Map providers (OSM, Satellite, Topo)
│       ├── layers.js        # GeoJSON loading, styling, and custom divIcons
│       ├── popup.js         # Leaflet popup templates
│       ├── sidebar.js       # Directory listings, details panels, tabs
│       ├── spatialTools.js  # Turf.js Buffer, Distance, and Nearest neighbor calculations
│       ├── search.js        # Autocomplete search logic
│       ├── filter.js        # Checkbox overlay togglers
│       └── map.js           # Core map initialization & namespace orchestrator
│
├── .gitignore
└── README.md
```

---

## ⚙️ Installation & Running Locally

### Prerequisites
* [Node.js](https://nodejs.org/) (v16+ recommended)

### Steps to Run
1. Clone or extract the project directory.
2. Open your terminal inside the `backend/` folder:
   ```bash
   cd backend
   ```
3. Install the dependencies:
   ```bash
   npm install
   ```
4. Start the Express server:
   ```bash
   npm start
   ```
5. Open your web browser and navigate to:
   **[http://localhost:3000](http://localhost:3000)**

---

## 🛰️ Spatial Functions (Turf.js Code Samples)

### 1. Buffer Analysis
Creates a polygon surrounding a point, then check which amenities intersect it:
```javascript
const buffered = turf.buffer(sourcePointFeature, radiusKm, { units: 'kilometers' });
const isInside = turf.booleanPointInPolygon(targetPointFeature, buffered);
```

### 2. Distance Measurement
Calculates the great-circle distance between two points:
```javascript
const distance = turf.distance(pointA, pointB, { units: 'kilometers' });
```

### 3. Nearest Location Finder
Finds the nearest point feature from a collection to a target point:
```javascript
const nearest = turf.nearestPoint(sourceAttractionPoint, targetCollectionGeoJSON);
// The resulting feature automatically contains nearest.properties.distanceToPoint
```

---

## 📄 License
This project is open-source and available under the ISC License.
