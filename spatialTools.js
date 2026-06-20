/**
 * Spatial Analysis Module (Turf.js)
 * Implements Buffer Analysis, Distance Measurement, and Nearest Location Finder
 */

const SpatialToolsManager = (function() {
  
  // Local state variables for drawn layers
  let bufferLayer = null;
  let distanceLayer = null;
  let nearestLayer = null;
  
  // Interactive clicking variables for distance
  let isClickMeasuring = false;
  let clickPoints = [];
  let clickMarkers = [];

  /**
   * Initializes event handlers for GIS tools
   */
  function init() {
    // 1. Buffer Controls
    document.getElementById('btn-buffer').addEventListener('click', generateBuffer);
    document.getElementById('btn-clear-buffer').addEventListener('click', clearBuffer);

    // 2. Distance Controls
    document.getElementById('btn-calc-distance').addEventListener('click', calculateDropdownDistance);
    document.getElementById('btn-click-measure').addEventListener('click', toggleClickDistanceMeasurement);
    document.getElementById('btn-clear-distance').addEventListener('click', clearDistanceMeasurement);
    
    // Subtab navigation for Distance
    document.getElementById('subtab-dist-select').addEventListener('click', function() {
      switchSubtab('dist-select');
    });
    document.getElementById('subtab-dist-click').addEventListener('click', function() {
      switchSubtab('dist-click');
    });

    // 3. Nearest Location Controls
    document.getElementById('btn-find-nearest').addEventListener('click', findNearestLocation);
    document.getElementById('btn-clear-nearest').addEventListener('click', clearNearestFinder);
  }

  /**
   * Populate dropdown selections for GIS tools
   * @param {Array} touristFeatures - GeoJSON tourist attraction points
   * @param {Array} allPoints - GeoJSON features for all named places
   */
  function populateDropdowns(touristFeatures, allPoints) {
    const bufferSelect = document.getElementById('buffer-source');
    const distStartSelect = document.getElementById('dist-start');
    const distEndSelect = document.getElementById('dist-end');
    const nearestSelect = document.getElementById('nearest-source');

    // Clear previous options
    bufferSelect.innerHTML = '';
    distStartSelect.innerHTML = '';
    distEndSelect.innerHTML = '';
    nearestSelect.innerHTML = '';

    // Sort tourist attractions alphabetically
    const sortedTourists = [...touristFeatures].sort((a, b) => 
      a.properties.name.localeCompare(b.properties.name)
    );

    // Sort all locations for distance measurement
    const sortedAllPoints = [...allPoints].sort((a, b) => 
      a.properties.name.localeCompare(b.properties.name)
    );

    // Populate buffer & nearest dropdowns (Tourist places only)
    sortedTourists.forEach(f => {
      const opt1 = new Option(f.properties.name, f.properties.id);
      const opt2 = new Option(f.properties.name, f.properties.id);
      bufferSelect.add(opt1);
      nearestSelect.add(opt2);
    });

    // Populate distance dropdowns (All POIs)
    sortedAllPoints.forEach(f => {
      const optStart = new Option(f.properties.name, f.properties.id);
      const optEnd = new Option(f.properties.name, f.properties.id);
      distStartSelect.add(optStart);
      distEndSelect.add(optEnd);
    });

    // Set end location default to a different index
    if (distEndSelect.options.length > 1) {
      distEndSelect.selectedIndex = 1;
    }
  }

  /**
   * Switches distance measurement sub-tabs
   */
  function switchSubtab(subtab) {
    document.querySelectorAll('.subtab-btn').forEach(btn => {
      if (btn.id === `subtab-${subtab}`) btn.classList.add('active');
      else btn.classList.remove('active');
    });

    document.querySelectorAll('.subtab-content').forEach(content => {
      if (content.id === `${subtab}-panel`) content.classList.add('active');
      else content.classList.remove('active');
    });

    // Deactivate map clicking if switching away
    if (subtab !== 'dist-click' && isClickMeasuring) {
      toggleClickDistanceMeasurement();
    }
  }

  /* ==========================================
     1. BUFFER ANALYSIS (Turf.js)
     ========================================== */
  function generateBuffer() {
    const resultsPanel = document.getElementById('buffer-results');
    try {
      clearBuffer();

      const selectedId = document.getElementById('buffer-source').value;
      const radiusEl = document.querySelector('input[name="buffer-radius"]:checked');
      const radiusMeters = radiusEl ? parseFloat(radiusEl.value) : 1000;
      
      // Fetch source feature
      const sourceFeature = MapManager.getFeatureById(selectedId);
      if (!sourceFeature) {
        throw new Error("Selected attraction could not be found in loaded layers.");
      }

      if (typeof turf === 'undefined') {
        throw new Error("Turf.js library is not loaded. Please ensure you are connected to the internet to load the CDN scripts.");
      }

      // Use turf.buffer to create a buffer polygon around point (radius in kilometers)
      const radiusKm = radiusMeters / 1000;
      const buffered = turf.buffer(sourceFeature, radiusKm, { units: 'kilometers' });

      // Render buffer on map
      const map = MapManager.getMapInstance();
      bufferLayer = L.geoJSON(buffered, {
        style: {
          color: '#06b6d4',
          weight: 2,
          fillColor: '#06b6d4',
          fillOpacity: 0.15,
          dashArray: '5, 5'
        }
      }).addTo(map);

      // Zoom map to the buffer bounds
      map.fitBounds(bufferLayer.getBounds());

      // Query features inside the buffer
      const allQueryLayers = ['hotels', 'restaurants', 'heritage_sites', 'trekking_sites'];
      const containedItems = {
        hotels: [],
        restaurants: [],
        heritage_sites: [],
        trekking_sites: []
      };

      allQueryLayers.forEach(layerKey => {
        const layerGeojson = MapManager.getRawLayerGeoJSON(layerKey);
        if (!layerGeojson) return;

        layerGeojson.features.forEach(f => {
          if (f.geometry.type === 'Point') {
            // Point in Polygon check
            if (turf.booleanPointInPolygon(f, buffered)) {
              containedItems[layerKey].push(f.properties.name);
            }
          } else if (f.geometry.type === 'LineString') {
            // Check if any point on the trekking line is inside the buffer
            let intersects = false;
            f.geometry.coordinates.forEach(coord => {
              const pt = turf.point(coord);
              if (turf.booleanPointInPolygon(pt, buffered)) {
                intersects = true;
              }
            });
            if (intersects) {
              containedItems[layerKey].push(f.properties.name);
            }
          }
        });
      });

      // Populate results container
      resultsPanel.style.display = 'block';
      document.getElementById('btn-clear-buffer').style.display = 'block';

      let listHTML = '';
      let totalFound = 0;
      
      for (const [key, items] of Object.entries(containedItems)) {
        if (items.length > 0) {
          totalFound += items.length;
          const displayName = key.replace('_', ' ').replace(/\b\w/g, c => c.toUpperCase());
          listHTML += `
            <div style="margin-top: 6px;">
              <strong>${displayName} (${items.length}):</strong>
              <ul style="padding-left: 15px; margin-top: 3px;">
                ${items.map(name => `<li>${name}</li>`).join('')}
              </ul>
            </div>
          `;
        }
      }

      resultsPanel.innerHTML = `
        <h4>Buffer Analysis Results</h4>
        <div class="result-stat-group">
          <span>Attraction:</span>
          <span>${sourceFeature.properties.name}</span>
        </div>
        <div class="result-stat-group">
          <span>Radius:</span>
          <span>${radiusKm} km</span>
        </div>
        <div class="result-stat-group">
          <span>Total Amenities Found:</span>
          <span>${totalFound}</span>
        </div>
        ${totalFound > 0 ? listHTML : '<div style="margin-top: 5px; color: var(--accent-warning);">No nearby facilities found within buffer range.</div>'}
      `;
    } catch (err) {
      console.error(err);
      resultsPanel.style.display = 'block';
      document.getElementById('btn-clear-buffer').style.display = 'block';
      resultsPanel.innerHTML = `
        <h4 style="color: var(--accent-danger);"><i class="fa-solid fa-triangle-exclamation"></i> Analysis Error</h4>
        <p style="color: var(--text-muted); font-size: 0.8rem; line-height: 1.4; margin-top: 5px;">${err.message}</p>
      `;
    }
  }


  function clearBuffer() {
    const map = MapManager.getMapInstance();
    if (bufferLayer && map.hasLayer(bufferLayer)) {
      map.removeLayer(bufferLayer);
    }
    bufferLayer = null;
    document.getElementById('buffer-results').style.display = 'none';
    document.getElementById('btn-clear-buffer').style.display = 'none';
  }

  /* ==========================================
     2. DISTANCE MEASUREMENT (Turf.js)
     ========================================== */
  function calculateDropdownDistance() {
    const resultsPanel = document.getElementById('distance-results');
    try {
      clearDistanceMeasurement();

      const startId = document.getElementById('dist-start').value;
      const endId = document.getElementById('dist-end').value;

      if (startId === endId) {
        throw new Error("Start and End locations must be different!");
      }

      const startFeature = MapManager.getFeatureById(startId);
      const endFeature = MapManager.getFeatureById(endId);

      if (!startFeature || !endFeature) {
        throw new Error("Could not find start or end features.");
      }

      if (typeof turf === 'undefined') {
        throw new Error("Turf.js library is not loaded. Please ensure you are connected to the internet to load the CDN scripts.");
      }

      // Turf distance (defaults to Kilometers)
      const distanceVal = turf.distance(startFeature, endFeature, { units: 'kilometers' });

      // Draw lines connecting them
      const coordinates = [
        startFeature.geometry.coordinates,
        endFeature.geometry.coordinates
      ];

      drawDistanceLine(coordinates, startFeature.properties.name, endFeature.properties.name, distanceVal);
    } catch (err) {
      console.error(err);
      resultsPanel.style.display = 'block';
      document.getElementById('btn-clear-distance').style.display = 'block';
      resultsPanel.innerHTML = `
        <h4 style="color: var(--accent-danger);"><i class="fa-solid fa-triangle-exclamation"></i> Calculation Error</h4>
        <p style="color: var(--text-muted); font-size: 0.8rem; line-height: 1.4; margin-top: 5px;">${err.message}</p>
      `;
    }
  }


  function drawDistanceLine(coords, nameA, nameB, distVal) {
    const map = MapManager.getMapInstance();

    // Leaflet requires lat/lng instead of lng/lat
    const latlngs = coords.map(c => [c[1], c[0]]);

    // Render connection line
    distanceLayer = L.polyline(latlngs, {
      color: '#f59e0b',
      weight: 3,
      opacity: 0.8,
      dashArray: '6, 6'
    }).addTo(map);

    // Zoom map to cover both points
    map.fitBounds(distanceLayer.getBounds(), { padding: [50, 50] });

    // Update panel details
    const resultsPanel = document.getElementById('distance-results');
    resultsPanel.style.display = 'block';
    document.getElementById('btn-clear-distance').style.display = 'block';

    resultsPanel.innerHTML = `
      <h4>Distance Calculation</h4>
      <div class="result-stat-group">
        <span>From:</span>
        <span>${nameA}</span>
      </div>
      <div class="result-stat-group">
        <span>To:</span>
        <span>${nameB}</span>
      </div>
      <div class="result-stat-group" style="border-top: 1px solid var(--border-color); padding-top: 5px; margin-top: 5px;">
        <span>Measured Distance:</span>
        <span style="color: var(--accent-warning); font-size: 1.1em;">${distVal.toFixed(3)} km</span>
      </div>
    `;
  }

  function toggleClickDistanceMeasurement() {
    const map = MapManager.getMapInstance();
    const measureBtn = document.getElementById('btn-click-measure');

    if (!isClickMeasuring) {
      // Activate clicking Mode
      isClickMeasuring = true;
      clickPoints = [];
      clearClickMarkers();
      clearDistanceMeasurement();
      
      measureBtn.innerHTML = '<i class="fa-solid fa-hand"></i> Stop Measuring';
      measureBtn.classList.add('btn-primary');
      measureBtn.classList.remove('btn-secondary');
      
      map.on('click', handleMapClickForDistance);
      map.getContainer().style.cursor = 'crosshair';
    } else {
      // Deactivate clicking Mode
      isClickMeasuring = false;
      measureBtn.innerHTML = '<i class="fa-solid fa-mouse-pointer"></i> Activate Map Clicking';
      measureBtn.classList.remove('btn-primary');
      measureBtn.classList.add('btn-secondary');
      
      map.off('click', handleMapClickForDistance);
      map.getContainer().style.cursor = '';
    }
  }

  function handleMapClickForDistance(e) {
    const map = MapManager.getMapInstance();
    const coord = [e.latlng.lng, e.latlng.lat]; // Turf coordinates [lng, lat]
    clickPoints.push(coord);

    // Drop temporary pin marker
    const marker = L.circleMarker(e.latlng, {
      radius: 6,
      fillColor: '#f59e0b',
      color: '#ffffff',
      weight: 2,
      fillOpacity: 1
    }).addTo(map);

    clickMarkers.push(marker);

    if (clickPoints.length === 1) {
      // Inform about first click
      const resultsPanel = document.getElementById('distance-results');
      resultsPanel.style.display = 'block';
      resultsPanel.innerHTML = `
        <div style="color: var(--accent-warning); text-align: center;">
          <i class="fa-solid fa-spinner fa-spin"></i> Point A dropped. Click on map for Point B.
        </div>
      `;
    } else if (clickPoints.length === 2) {
      // Calculate distance between points
      const ptA = turf.point(clickPoints[0]);
      const ptB = turf.point(clickPoints[1]);
      const distanceVal = turf.distance(ptA, ptB, { units: 'kilometers' });

      // Render connecting lines
      drawDistanceLine(clickPoints, `Point A (${clickPoints[0][1].toFixed(4)}, ${clickPoints[0][0].toFixed(4)})`, `Point B (${clickPoints[1][1].toFixed(4)}, ${clickPoints[1][0].toFixed(4)})`, distanceVal);

      // Deactivate click mode after double collection
      toggleClickDistanceMeasurement();
    }
  }

  function clearClickMarkers() {
    const map = MapManager.getMapInstance();
    clickMarkers.forEach(m => {
      if (map.hasLayer(m)) map.removeLayer(m);
    });
    clickMarkers = [];
  }

  function clearDistanceMeasurement() {
    const map = MapManager.getMapInstance();
    if (distanceLayer && map.hasLayer(distanceLayer)) {
      map.removeLayer(distanceLayer);
    }
    distanceLayer = null;
    clearClickMarkers();
    clickPoints = [];
    document.getElementById('distance-results').style.display = 'none';
    document.getElementById('btn-clear-distance').style.display = 'none';
  }

  /* ==========================================
     3. NEAREST LOCATION FINDER (Turf.js)
     ========================================== */
  function findNearestLocation() {
    const resultsPanel = document.getElementById('nearest-results');
    try {
      clearNearestFinder();

      const selectedSourceId = document.getElementById('nearest-source').value;
      const targetLayerKey = document.getElementById('nearest-target-type').value;

      const sourceAttraction = MapManager.getFeatureById(selectedSourceId);
      const targetGeoJSON = MapManager.getRawLayerGeoJSON(targetLayerKey);

      if (!sourceAttraction || !targetGeoJSON || targetGeoJSON.features.length === 0) {
        throw new Error("Target collection is empty or could not be found.");
      }

      if (typeof turf === 'undefined') {
        throw new Error("Turf.js library is not loaded. Please ensure you are connected to the internet to load the CDN scripts.");
      }

      // Turf nearestPoint returns nearest point feature from a collection
      const nearestResult = turf.nearestPoint(sourceAttraction, targetGeoJSON);
      if (!nearestResult) {
        throw new Error("Could not compute nearest location.");
      }

      const map = MapManager.getMapInstance();
      const sourceCoord = sourceAttraction.geometry.coordinates;
      const targetCoord = nearestResult.geometry.coordinates;
      const distanceVal = nearestResult.properties.distanceToPoint; // Automatically appended by turf.nearestPoint

      // Draw connecting line between attraction and nearest destination
      const latlngs = [
        [sourceCoord[1], sourceCoord[0]],
        [targetCoord[1], targetCoord[0]]
      ];

      nearestLayer = L.polyline(latlngs, {
        color: '#10b981',
        weight: 3,
        opacity: 0.9,
        dashArray: '4, 4'
      }).addTo(map);

      // Zoom bounds
      map.fitBounds(nearestLayer.getBounds(), { padding: [60, 60] });

      // Show details
      resultsPanel.style.display = 'block';
      document.getElementById('btn-clear-nearest').style.display = 'block';

      resultsPanel.innerHTML = `
        <h4>Nearest Location Results</h4>
        <div class="result-stat-group">
          <span>From Attraction:</span>
          <span>${sourceAttraction.properties.name}</span>
        </div>
        <div class="result-stat-group">
          <span>Nearest ${targetLayerKey === 'hotels' ? 'Hotel' : 'Restaurant'}:</span>
          <span style="color: var(--accent-success); font-weight: bold;">${nearestResult.properties.name}</span>
        </div>
        <div class="result-stat-group">
          <span>Straight Line Distance:</span>
          <span>${distanceVal.toFixed(3)} km</span>
        </div>
        <button class="btn btn-secondary btn-block" style="padding: 5px; margin-top: 8px; font-size: 0.75rem;" onclick="SidebarManager.showDetails('${nearestResult.properties.id}')">
          <i class="fa-solid fa-info-circle"></i> View details of ${nearestResult.properties.name}
        </button>
      `;
    } catch (err) {
      console.error(err);
      resultsPanel.style.display = 'block';
      document.getElementById('btn-clear-nearest').style.display = 'block';
      resultsPanel.innerHTML = `
        <h4 style="color: var(--accent-danger);"><i class="fa-solid fa-triangle-exclamation"></i> Nearest Search Error</h4>
        <p style="color: var(--text-muted); font-size: 0.8rem; line-height: 1.4; margin-top: 5px;">${err.message}</p>
      `;
    }
  }


  function clearNearestFinder() {
    const map = MapManager.getMapInstance();
    if (nearestLayer && map.hasLayer(nearestLayer)) {
      map.removeLayer(nearestLayer);
    }
    nearestLayer = null;
    document.getElementById('nearest-results').style.display = 'none';
    document.getElementById('btn-clear-nearest').style.display = 'none';
  }

  return {
    init: init,
    populateDropdowns: populateDropdowns
  };

})();
