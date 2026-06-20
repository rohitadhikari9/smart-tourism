/**
 * Layer Filtering & Visibility Module
 * Binds DOM checkboxes to Leaflet layer states
 */

const FilterManager = (function() {
  
  /**
   * Initializes event listeners for all layer checkboxes
   */
  function init() {
    // 1. Tourism Layers
    bindCheckbox('layer-tourist', 'tourist', 'list-group-tourist');
    bindCheckbox('layer-heritage', 'heritage_sites', 'list-group-heritage');
    bindCheckbox('layer-trekking', 'trekking_sites', 'list-group-trekking');
    bindCheckbox('layer-hotels', 'hotels', 'list-group-hotels');
    bindCheckbox('layer-restaurants', 'restaurants', 'list-group-restaurants');

    // 2. Boundary Layers
    bindCheckbox('layer-local', 'local_boundary');
    bindCheckbox('layer-district', 'district_boundary');
    bindCheckbox('layer-province', 'province_boundary');
  }

  /**
   * Helper function to bind checkboxes to MapManager actions
   * @param {String} checkboxId - DOM checkbox element ID
   * @param {String} mapLayerKey - Associated map layer identifier
   * @param {String} listGroupId - Optional sidebar accordion element ID to hide/show
   */
  function bindCheckbox(checkboxId, mapLayerKey, listGroupId = null) {
    const checkbox = document.getElementById(checkboxId);
    if (!checkbox) return;

    checkbox.addEventListener('change', function() {
      const isVisible = this.checked;
      
      // Update Layer on Map
      MapManager.toggleLayer(mapLayerKey, isVisible);

      // Update Directory listing card (collapsible item)
      if (listGroupId) {
        const groupEl = document.getElementById(listGroupId);
        if (groupEl) {
          if (isVisible) {
            groupEl.style.display = 'block';
          } else {
            groupEl.style.display = 'none';
          }
        }
      }
    });
  }

  return {
    init: init
  };

})();
