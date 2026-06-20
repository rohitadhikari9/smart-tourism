/**
 * Popup Content Generator Module
 * Generates custom HTML markup for Leaflet map popups
 */

const PopupManager = (function() {

  /**
   * Generates popup content for point and line layers
   * @param {Object} properties - GeoJSON feature properties
   * @returns {String} HTML markup string
   */
  function generateContent(properties) {
    const name = properties.name || 'Unnamed Location';
    const category = properties.category || 'POI';
    const description = properties.description || 'No description available.';
    const image = properties.image_url || 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=400&q=80';
    const id = properties.id;

    // Define category color classes
    let catClass = 'popup-cat';
    if (category === 'Tourist Places') catClass += ' details-badge-tourist';
    else if (category === 'Heritage Sites') catClass += ' details-badge-heritage';
    else if (category === 'Trekking Sites') catClass += ' details-badge-trekking';
    else if (category === 'Hotels') catClass += ' details-badge-hotel';
    else if (category === 'Restaurants') catClass += ' details-badge-restaurant';

    return `
      <div class="custom-popup-card">
        <img src="${image}" alt="${name}" class="popup-img" onerror="this.src='https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=400&q=80'">
        <div class="popup-content">
          <h4>${name}</h4>
          <p>${description.substring(0, 85)}${description.length > 85 ? '...' : ''}</p>
          <div class="popup-footer">
            <span class="${catClass}">${category}</span>
            <span class="popup-more-btn" onclick="SidebarManager.showDetails('${id}')">
              More Info <i class="fa-solid fa-arrow-right-long"></i>
            </span>
          </div>
        </div>
      </div>
    `;
  }

  return {
    generateContent: generateContent
  };

})();
