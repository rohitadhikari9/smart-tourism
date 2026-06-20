const fs = require('fs');
const path = require('path');

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const USER_AGENT = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';

// 1. HELPER FOR NOMINATIM POI SEARCH
async function searchPOI(name, fallbackLng, fallbackLat) {
  const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(name + ", Pokhara, Nepal")}&format=json&limit=1`;
  try {
    const response = await fetch(url, { headers: { 'User-Agent': USER_AGENT } });
    if (!response.ok) throw new Error(`Status ${response.status}`);
    const data = await response.json();
    if (data && data.length > 0) {
      console.log(`OSM Found [${name}]: ${data[0].lat}, ${data[0].lon}`);
      return [parseFloat(data[0].lon), parseFloat(data[0].lat)];
    }
  } catch (e) {
    console.warn(`OSM Search failed for [${name}], using fallback:`, e.message);
  }
  return [fallbackLng, fallbackLat];
}

// 2. HELPER FOR OVERPASS GEOMETRIES (ROADS / RIVERS)
async function fetchOverpassLineString(overpassQuery) {
  const url = `https://overpass-api.de/api/interpreter?data=${encodeURIComponent(overpassQuery)}`;
  try {
    const response = await fetch(url, { headers: { 'User-Agent': USER_AGENT } });
    if (!response.ok) throw new Error(`Status ${response.status}`);
    const data = await response.json();
    
    if (data && data.elements && data.elements.length > 0) {
      const lineStrings = [];
      data.elements.forEach(el => {
        if (el.type === 'way' && el.geometry && el.geometry.length > 0) {
          const coords = el.geometry.map(pt => [pt.lon, pt.lat]);
          lineStrings.push(coords);
        }
      });
      
      if (lineStrings.length === 1) {
        return { type: "LineString", coordinates: lineStrings[0] };
      } else if (lineStrings.length > 1) {
        return { type: "MultiLineString", coordinates: lineStrings };
      }
    }
  } catch (e) {
    console.warn(`Overpass query failed:`, e.message);
  }
  return null;
}

// 3. MAIN RUNNER
async function main() {
  const dataDir = path.join(__dirname, 'frontend', 'public', 'data');
  console.log("Updating POIs & Geometries from OpenStreetMap...");

  // --- A. UPDATE TOURIST PLACES ---
  const tPath = path.join(dataDir, 'tourist_places.geojson');
  if (fs.existsSync(tPath)) {
    const tData = JSON.parse(fs.readFileSync(tPath, 'utf8'));
    for (const f of tData.features) {
      const name = f.properties.name;
      const [oldLng, oldLat] = f.geometry.coordinates;
      const [newLng, newLat] = await searchPOI(name, oldLng, oldLat);
      f.geometry.coordinates = [newLng, newLat];
      f.properties.latitude = newLat;
      f.properties.longitude = newLng;
      await sleep(1200); // Respect OSM rate limit
    }
    fs.writeFileSync(tPath, JSON.stringify(tData, null, 2));
    console.log("Saved updated tourist places.");
  }

  // --- B. UPDATE HERITAGE SITES ---
  const hPath = path.join(dataDir, 'heritage_sites.geojson');
  if (fs.existsSync(hPath)) {
    const hData = JSON.parse(fs.readFileSync(hPath, 'utf8'));
    for (const f of hData.features) {
      const name = f.properties.name;
      const [oldLng, oldLat] = f.geometry.coordinates;
      const [newLng, newLat] = await searchPOI(name, oldLng, oldLat);
      f.geometry.coordinates = [newLng, newLat];
      f.properties.latitude = newLat;
      f.properties.longitude = newLng;
      await sleep(1200);
    }
    fs.writeFileSync(hPath, JSON.stringify(hData, null, 2));
    console.log("Saved updated heritage sites.");
  }

  // --- C. UPDATE HOTELS ---
  const hotelPath = path.join(dataDir, 'hotels.geojson');
  if (fs.existsSync(hotelPath)) {
    const hotelData = JSON.parse(fs.readFileSync(hotelPath, 'utf8'));
    for (const f of hotelData.features) {
      const name = f.properties.name;
      const [oldLng, oldLat] = f.geometry.coordinates;
      const [newLng, newLat] = await searchPOI(name, oldLng, oldLat);
      f.geometry.coordinates = [newLng, newLat];
      f.properties.latitude = newLat;
      f.properties.longitude = newLng;
      await sleep(1200);
    }
    fs.writeFileSync(hotelPath, JSON.stringify(hotelData, null, 2));
    console.log("Saved updated hotels.");
  }

  // --- D. UPDATE RESTAURANTS ---
  const rPath = path.join(dataDir, 'restaurants.geojson');
  if (fs.existsSync(rPath)) {
    const rData = JSON.parse(fs.readFileSync(rPath, 'utf8'));
    for (const f of rData.features) {
      const name = f.properties.name;
      const [oldLng, oldLat] = f.geometry.coordinates;
      const [newLng, newLat] = await searchPOI(name, oldLng, oldLat);
      f.geometry.coordinates = [newLng, newLat];
      f.properties.latitude = newLat;
      f.properties.longitude = newLng;
      await sleep(1200);
    }
    fs.writeFileSync(rPath, JSON.stringify(rData, null, 2));
    console.log("Saved updated restaurants.");
  }

  // --- E. UPDATE RIVERS (SETI & HARPAN) ---
  const riverPath = path.join(dataDir, 'rivers.geojson');
  if (fs.existsSync(riverPath)) {
    const riverData = JSON.parse(fs.readFileSync(riverPath, 'utf8'));
    
    // Seti River
    const setiGeom = await fetchOverpassLineString(`[out:json];way["name"~"Seti"]["waterway"];out geom;`);
    if (setiGeom) {
      riverData.features[0].geometry = setiGeom;
      console.log("Seti River geometry updated from OSM.");
    }
    await sleep(1500);

    // Harpan Khola Feeder
    const harpanGeom = await fetchOverpassLineString(`[out:json];way["name"~"Harpan"]["waterway"];out geom;`);
    if (harpanGeom) {
      riverData.features[1].geometry = harpanGeom;
      console.log("Harpan Khola geometry updated from OSM.");
    }
    fs.writeFileSync(riverPath, JSON.stringify(riverData, null, 2));
  }

  // --- F. UPDATE ROADS (HIGHWAYS & Lakeside) ---
  const roadPath = path.join(dataDir, 'roads.geojson');
  if (fs.existsSync(roadPath)) {
    const roadData = JSON.parse(fs.readFileSync(roadPath, 'utf8'));

    // Prithvi Highway
    const prithviGeom = await fetchOverpassLineString(`[out:json];way["name"="Prithvi Highway"]["highway"];out geom;`);
    if (prithviGeom) roadData.features[0].geometry = prithviGeom;
    await sleep(1500);

    // Siddhartha Highway
    const siddharthaGeom = await fetchOverpassLineString(`[out:json];way["name"="Siddhartha Highway"]["highway"];out geom;`);
    if (siddharthaGeom) roadData.features[1].geometry = siddharthaGeom;
    await sleep(1500);

    // Lakeside Road
    const lakesideGeom = await fetchOverpassLineString(`[out:json];way["name"~"Lakeside"]["highway"];out geom;`);
    if (lakesideGeom) roadData.features[2].geometry = lakesideGeom;
    await sleep(1500);

    // Rashtra Bank Road (Link)
    const linkGeom = await fetchOverpassLineString(`[out:json];way["name"~"Rashtra Bank"]["highway"];out geom;`);
    if (linkGeom) roadData.features[3].geometry = linkGeom;
    await sleep(1500);

    // Chhorepatan Road
    const accessGeom = await fetchOverpassLineString(`[out:json];way["name"~"Chhorepatan"]["highway"];out geom;`);
    if (accessGeom) roadData.features[4].geometry = accessGeom;

    fs.writeFileSync(roadPath, JSON.stringify(roadData, null, 2));
    console.log("Saved updated roads.");
  }

  console.log("OSM update successfully completed!");
}

main();
