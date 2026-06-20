/**
 * Layers Styling and Fetching Module
 * Manages loading GeoJSON from the REST backend and applying Leaflet styles/icons
 */

const LayerManager = (function() {

  // Local GeoJSON layers storage
  const loadedGeoJSON = {}; // Keeps raw GeoJSON data for spatial operations
  const mapLayers = {};      // Keeps Leaflet GeoJSON layer references

  /**
   * Loads all required GIS layers from the backend API
   * @param {L.Map} map - Leaflet map instance
   * @returns {Promise} Resolves when all layers are fetched and configured
   */
  async function loadAllLayers(map) {
    const layersToLoad = [
      { key: 'province_boundary', endpoint: 'province_boundary', type: 'boundary' },
      { key: 'district_boundary', endpoint: 'district_boundary', type: 'boundary' },
      { key: 'local_boundary', endpoint: 'local_boundary', type: 'boundary' },
      { key: 'tourist', endpoint: 'tourist_places', type: 'points' },
      { key: 'heritage_sites', endpoint: 'heritage_sites', type: 'points' },
      { key: 'hotels', endpoint: 'hotels', type: 'points' },
      { key: 'restaurants', endpoint: 'restaurants', type: 'points' },
      { key: 'trekking_sites', endpoint: 'trekking_sites', type: 'lines' }
    ];

    const fetchPromises = layersToLoad.map(async (layer) => {
      let geojson = null;
      
      try {
        let response;
        
        // 1. Try accessing the Node.js Express API endpoint first
        try {
          response = await fetch(`/api/geojson/${layer.endpoint}`);
        } catch (e) {
          // Fall back to local data file fetch
          try {
            response = await fetch(`../data/${layer.endpoint}.geojson`);
          } catch (localErr) {
            // Keep silent, fallback object handles this
          }
        }

        // 2. If backend is running but returned error (e.g. 404), try static path fallback
        if (response && !response.ok) {
          try {
            response = await fetch(`../data/${layer.endpoint}.geojson`);
          } catch (localErr) {
            // Keep silent, fallback object handles this
          }
        }

        if (response && response.ok) {
          geojson = await response.json();
        }
      } catch (err) {
        console.warn(`Fetch pipeline encountered error for ${layer.key}. Falling back to memory dictionary.`, err);
      }

      // 3. Absolute Fallback: Load from window.StaticGeoJSONData if network fetch was blocked/failed
      if (!geojson) {
        const fallbackKey = window.StaticGeoJSONData[layer.endpoint] ? layer.endpoint : layer.key;
        if (window.StaticGeoJSONData && window.StaticGeoJSONData[fallbackKey]) {
          geojson = window.StaticGeoJSONData[fallbackKey];
          console.log(`Loaded [${layer.key}] from static memory fallback successfully.`);
        } else {
          console.error(`Failed to load [${layer.key}]: No fetch response or static fallback found.`);
          return;
        }
      }

      loadedGeoJSON[layer.key] = geojson; // Save raw GeoJSON for Turf queries

        // Create Leaflet layer with appropriate styles/interactivity
        let leafletLayer;
        if (layer.type === 'boundary') {
          leafletLayer = createBoundaryLayer(geojson, layer.key);
        } else if (layer.type === 'points') {
          leafletLayer = createPointsLayer(geojson, layer.key);
        } else if (layer.type === 'lines') {
          leafletLayer = createLinesLayer(geojson, layer.key);
        }

        // Add to map by default
        leafletLayer.addTo(map);
        mapLayers[layer.key] = leafletLayer;

      } catch (err) {
        console.error(`Failed to load layer [${layer.key}]:`, err);
      }
    });

    await Promise.all(fetchPromises);
  }

  /* ==========================================
     STYLING GENERATORS
     ========================================== */

  /**
   * Stylize administrative boundary polygons
   */
  function createBoundaryLayer(geojson, key) {
    let styleObj = {};

    if (key === 'province_boundary') {
      styleObj = { color: '#8b5cf6', weight: 3, fillOpacity: 0, dashArray: '10, 10' };
    } else if (key === 'district_boundary') {
      styleObj = { color: '#3b82f6', weight: 2.5, fillOpacity: 0, dashArray: '5, 5' };
    } else if (key === 'local_boundary') {
      styleObj = { color: '#ec4899', weight: 2.5, fillOpacity: 0.04, fillColor: '#ec4899' };
    }

    return L.geoJSON(geojson, {
      style: styleObj,
      interactive: true
    }).bindPopup(layer => {
      const props = layer.feature.properties;
      return `<div style="padding:5px;"><strong>${props.name}</strong><br>${props.description || ''}</div>`;
    });
  }

  /**
   * Create custom markers for POIs
   */
  function createPointsLayer(geojson, key) {
    return L.geoJSON(geojson, {
      pointToLayer: function(feature, latlng) {
        const icon = getCustomMarkerIcon(feature.properties.category);
        return L.marker(latlng, { icon: icon });
      },
      onEachFeature: function(feature, layer) {
        // Bind popup content from PopupManager
        layer.bindPopup(PopupManager.generateContent(feature.properties), {
          className: 'custom-popup'
        });

        // Click handler to reveal details in the sidebar panel
        layer.on('click', () => {
          SidebarManager.showDetails(feature.properties.id);
        });
      }
    });
  }

  /**
   * Create customized lines for trekking trails
   */
  function createLinesLayer(geojson, key) {
    return L.geoJSON(geojson, {
      style: {
        color: '#10b981', // Emerald
        weight: 4,
        opacity: 0.8,
        dashArray: '6, 6'
      },
      onEachFeature: function(feature, layer) {
        layer.bindPopup(PopupManager.generateContent(feature.properties), {
          className: 'custom-popup'
        });

        layer.on('click', () => {
          SidebarManager.showDetails(feature.properties.id);
        });

        // Hover animations
        layer.on('mouseover', function() {
          this.setStyle({ color: '#06b6d4', weight: 6, opacity: 1 });
        });
        layer.on('mouseout', function() {
          this.setStyle({ color: '#10b981', weight: 4, opacity: 0.8 });
        });
      }
    });
  }

  /**
   * Generates a circular pin marker incorporating FontAwesome
   */
  function getCustomMarkerIcon(category) {
    let iconClass = 'fa-location-dot';
    let pinClass = 'custom-pin';

    if (category === 'Tourist Places') {
      iconClass = 'fa-camera-retro';
      pinClass += ' pin-tourist';
    } else if (category === 'Heritage Sites') {
      iconClass = 'fa-gopuram';
      pinClass += ' pin-heritage';
    } else if (category === 'Hotels') {
      iconClass = 'fa-hotel';
      pinClass += ' pin-hotel';
    } else if (category === 'Restaurants') {
      iconClass = 'fa-utensils';
      pinClass += ' pin-restaurant';
    }

    return L.divIcon({
      html: `<div class="${pinClass}"><i class="fa-solid ${iconClass}"></i></div>`,
      className: 'custom-div-icon',
      iconSize: [32, 32],
      iconAnchor: [16, 32],
      popupAnchor: [0, -30]
    });
  }

  /* ==========================================
     EXPORTS
     ========================================== */

  return {
    loadAllLayers: loadAllLayers,
    getRawGeoJSON: () => loadedGeoJSON,
    getMapLayers: () => mapLayers
  };

})();
