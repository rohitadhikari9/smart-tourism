/**
 * Map Orchestrator Module (MapManager)
 * Initializes Leaflet, binds controls, loads GIS layers, and exposes coordination APIs
 */

const MapManager = (function() {
  
  let map;
  
  // Center coordinates of Pokhara Metropolitan City
  const POKHARA_CENTER = [28.215, 83.985];
  const DEFAULT_ZOOM = 12.5;

  /**
   * Main setup runner
   */
  async function init() {
    // 1. Initialize map container
    map = L.map('map', {
      center: POKHARA_CENTER,
      zoom: DEFAULT_ZOOM,
      zoomControl: false, // Custom position
      layers: [Basemaps.osm] // Default basemap
    });

    // Add zoom control at bottom-right
    L.control.zoom({
      position: 'bottomright'
    }).addTo(map);

    // Add Layer control for Basemaps
    const baseMapsConfig = {
      "OpenStreetMap": Basemaps.osm,
      "Esri Satellite": Basemaps.satellite,
      "OpenTopoMap": Basemaps.topo
    };
    L.control.layers(baseMapsConfig, null, { position: 'topright' }).addTo(map);

    // 2. Load layers asynchronously
    await LayerManager.loadAllLayers(map);

    // 3. Initialize modules
    SidebarManager.init();
    SpatialToolsManager.init();
    SearchManager.init();
    FilterManager.init();

    // 4. Populate sidebar directory listings
    populateSidebarDirectories();

    // 5. Populate GIS Tools dropdowns
    populateGISToolsSelectors();
  }

  /**
   * Populates category-wise directory panels on launch
   */
  function populateSidebarDirectories() {
    const rawData = LayerManager.getRawGeoJSON();
    
    SidebarManager.populateDirectory('tourist-places', rawData.tourist.features);
    SidebarManager.populateDirectory('heritage-sites', rawData.heritage_sites.features);
    SidebarManager.populateDirectory('trekking-sites', rawData.trekking_sites.features);
    SidebarManager.populateDirectory('hotels', rawData.hotels.features);
    SidebarManager.populateDirectory('restaurants', rawData.restaurants.features);
  }

  /**
   * Feeds features into dropdown lists of Turf tools
   */
  function populateGISToolsSelectors() {
    const rawData = LayerManager.getRawGeoJSON();
    
    // Combine all points for general distance measuring dropdowns
    const allPoints = [
      ...rawData.tourist.features,
      ...rawData.heritage_sites.features,
      ...rawData.hotels.features,
      ...rawData.restaurants.features
    ];

    SpatialToolsManager.populateDropdowns(rawData.tourist.features, allPoints);
  }

  /* ==========================================
     COORDINATION METHODS (EXPOSED APIS)
     ========================================== */

  /**
   * Retrieves a feature by its unique id across all layers
   * @param {String} id - Feature ID
   */
  function getFeatureById(id) {
    const rawData = LayerManager.getRawGeoJSON();
    for (const key in rawData) {
      const match = rawData[key].features.find(f => f.properties.id === id);
      if (match) return match;
    }
    return null;
  }

  /**
   * Fetches Leaflet marker layer instance associated with a feature ID
   */
  function getLeafletLayerByFeatureId(id, categoryCode) {
    let layerKey = '';
    if (categoryCode === 'tourist' || categoryCode === 'tourist-places') layerKey = 'tourist';
    else if (categoryCode === 'heritage' || categoryCode === 'heritage-sites') layerKey = 'heritage_sites';
    else if (categoryCode === 'trekking' || categoryCode === 'trekking-sites') layerKey = 'trekking_sites';
    else if (categoryCode === 'hotels') layerKey = 'hotels';
    else if (categoryCode === 'restaurants') layerKey = 'restaurants';


    const lLayer = LayerManager.getMapLayers()[layerKey];
    if (!lLayer) return null;

    let targetLayer = null;
    lLayer.eachLayer(layer => {
      if (layer.feature && layer.feature.properties.id === id) {
        targetLayer = layer;
      }
    });
    return targetLayer;
  }

  /**
   * Fly-to selects a feature, highlights it, opens popup and updates sidebars
   */
  function selectFeatureById(id, categoryCode) {
    const feature = getFeatureById(id);
    const leafletLayer = getLeafletLayerByFeatureId(id, categoryCode);

    if (!feature) return;

    // Determine zoom coordinate
    let latlng;
    const geom = feature.geometry;
    if (geom.type === 'Point') {
      latlng = [geom.coordinates[1], geom.coordinates[0]];
    } else if (geom.type === 'LineString') {
      // Zoom to first point of line
      latlng = [geom.coordinates[0][1], geom.coordinates[0][0]];
    }

    // Zoom and pan
    map.flyTo(latlng, 15, {
      animate: true,
      duration: 1.5
    });

    // Open Leaflet Popup (if marker loaded on map)
    if (leafletLayer) {
      setTimeout(() => {
        leafletLayer.openPopup();
      }, 1000);
    }

    // Populate Sidebar Detail Panel
    SidebarManager.showDetails(id);
  }

  /**
   * Toggles layer visibility on the map
   */
  function toggleLayer(layerKey, isVisible) {
    const layer = LayerManager.getMapLayers()[layerKey];
    if (!layer) return;

    if (isVisible) {
      if (!map.hasLayer(layer)) map.addLayer(layer);
    } else {
      if (map.hasLayer(layer)) map.removeLayer(layer);
    }
  }

  /**
   * Combines all point features into a unified list for autocomplete search
   */
  function getAllPOIFeatures() {
    const rawData = LayerManager.getRawGeoJSON();
    if (!rawData.tourist) return [];
    
    return [
      ...rawData.tourist.features,
      ...rawData.heritage_sites.features,
      ...rawData.trekking_sites.features,
      ...rawData.hotels.features,
      ...rawData.restaurants.features
    ];
  }

  // Self-execute initialize on window load
  window.addEventListener('DOMContentLoaded', init);

  return {
    getMapInstance: () => map,
    getFeatureById: getFeatureById,
    getRawLayerGeoJSON: (key) => LayerManager.getRawGeoJSON()[key],
    getAllPOIFeatures: getAllPOIFeatures,
    toggleLayer: toggleLayer,
    selectFeatureById: selectFeatureById
  };

})();
