const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// Enable CORS
app.use(cors());

// Serve frontend statically
app.use(express.static(path.join(__dirname, '../frontend/dist')));

// Serve raw data directory statically just in case
app.use('/data', express.static(path.join(__dirname, '../frontend/dist/data')));

// API endpoint to retrieve specific GeoJSON layers dynamically
app.get('/api/geojson/:layerName', (req, res) => {
  const layerName = req.params.layerName;
  
  // Whitelist to prevent directory traversal
  const validLayers = [
    'province_boundary',
    'district_boundary',
    'local_boundary',
    'tourist_places',
    'hotels',
    'restaurants',
    'heritage_sites',
    'trekking_sites'
  ];

  if (!validLayers.includes(layerName)) {
    return res.status(400).json({ error: 'Invalid layer name requested.' });
  }

  const filePath = path.join(__dirname, '../data', `${layerName}.geojson`);

  fs.readFile(filePath, 'utf8', (err, data) => {
    if (err) {
      console.error(`Error reading ${layerName}.geojson:`, err);
      return res.status(500).json({ error: `Failed to read spatial layer: ${layerName}` });
    }
    try {
      const geojson = JSON.parse(data);
      res.setHeader('Content-Type', 'application/json');
      res.json(geojson);
    } catch (parseErr) {
      console.error(`JSON Parse error for ${layerName}.geojson:`, parseErr);
      res.status(500).json({ error: 'GeoJSON data corruption detected.' });
    }
  });
});

// Default route redirecting to index.html
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/dist/index.html'));
});

app.listen(PORT, () => {
  console.log(`=============================================================`);
  console.log(`🚀 Smart Tourism Map of Pokhara running at http://localhost:${PORT}`);
  console.log(`=============================================================`);
});
