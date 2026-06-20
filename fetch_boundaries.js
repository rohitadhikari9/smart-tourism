const fs = require('fs');
const path = require('path');

// OSM Relation IDs for the boundaries
const BOUNDARIES = [
  {
    osm_id: "R6104486", // Pokhara Metropolitan City
    filename: "pokhara_boundary.geojson",
    name: "Pokhara Metropolitan City"
  },
  {
    osm_id: "R4588149", // Kaski District
    filename: "kaski_boundary.geojson",
    name: "Kaski District"
  },
  {
    osm_id: "R10489605", // Gandaki Province
    filename: "gandaki_boundary.geojson",
    name: "Gandaki Province"
  }
];

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function fetchBoundary(item) {
  const url = `https://nominatim.openstreetmap.org/lookup?osm_ids=${item.osm_id}&format=geojson&polygon_geojson=1`;
  console.log(`Fetching boundary for ${item.name} (${item.osm_id}) from: ${url}`);
  
  const response = await fetch(url, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
    }
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch boundary: ${response.status} ${response.statusText}`);
  }

  const geojson = await response.json();
  if (!geojson || !geojson.features || geojson.features.length === 0) {
    throw new Error(`No features returned for OSM ID: ${item.osm_id}`);
  }

  // Set nice properties inside the geojson feature so our frontend can use it nicely
  const feature = geojson.features[0];
  feature.properties = {
    id: item.osm_id,
    name: item.name,
    category: "Boundary"
  };

  const destPath = path.join(__dirname, 'frontend', 'public', 'data', item.filename);
  fs.writeFileSync(destPath, JSON.stringify(geojson, null, 2));
  console.log(`Saved boundary for ${item.name} to ${destPath}`);
}

async function main() {
  for (const item of BOUNDARIES) {
    try {
      await fetchBoundary(item);
      // Wait 1.5 seconds between requests to comply with Nominatim rate limit policy
      await sleep(1500);
    } catch (err) {
      console.error(`Error fetching ${item.name}:`, err.message);
    }
  }
  console.log("Boundary fetch complete!");
}

main();
