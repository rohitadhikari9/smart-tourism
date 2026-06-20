const fs = require('fs');
const path = require('path');

const FILES = ['pokhara_boundary.geojson', 'kaski_boundary.geojson', 'gandaki_boundary.geojson'];

FILES.forEach(filename => {
  const filePath = path.join(__dirname, 'frontend', 'public', 'data', filename);
  if (!fs.existsSync(filePath)) return;

  const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  if (!data || !data.features || data.features.length === 0) return;

  data.features = data.features.map(feature => {
    if (!feature.geometry) return feature;

    const geom = feature.geometry;
    if (geom.type === 'Polygon') {
      // Keep only the first ring (outer boundary), discard any inner rings (holes/extra lines)
      if (geom.coordinates && geom.coordinates.length > 1) {
        console.log(`Cleaning inner rings for Polygon in ${filename}. Kept 1 outer ring, discarded ${geom.coordinates.length - 1} inner rings.`);
        geom.coordinates = [geom.coordinates[0]];
      }
    } else if (geom.type === 'MultiPolygon') {
      // For MultiPolygon, keep only the outer ring of each polygon part
      console.log(`Cleaning inner rings for MultiPolygon in ${filename}.`);
      geom.coordinates = geom.coordinates.map(polygon => {
        return [polygon[0]];
      });
    }

    return feature;
  });

  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
  console.log(`Successfully cleaned inner lines from ${filename}`);
});
