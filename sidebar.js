/**
 * Sidebar Panel & Directory Listing Module
 * Handles accordion panels, category listings, tab switching, and detailed cards
 */

const SidebarManager = (function() {
  
  // Cache DOM Elements
  let tabs, tabContents, detailsTabBtn, placeDetailsCard, themeToggleBtn;
  let isDarkMode = true; // Default dark mode

  /**
   * Initializes tab listeners and accordion controls
   */
  function init() {
    tabs = document.querySelectorAll('.tab-btn');
    tabContents = document.querySelectorAll('.tab-content');
    detailsTabBtn = document.getElementById('details-tab-btn');
    placeDetailsCard = document.getElementById('place-details-card');
    themeToggleBtn = document.getElementById('theme-toggle');

    // Tab click listeners
    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const targetTab = tab.getAttribute('data-tab');
        setActiveTab(targetTab);
      });
    });

    // Accordion listings toggle logic
    const accordionHeaders = document.querySelectorAll('.accordion-header');
    accordionHeaders.forEach(header => {
      header.addEventListener('click', function() {
        this.classList.toggle('active');
        const panel = this.nextElementSibling;
        if (panel.style.display === "block") {
          panel.style.display = "none";
        } else {
          panel.style.display = "block";
        }
      });
    });

    // Theme toggle click listener
    themeToggleBtn.addEventListener('click', toggleTheme);
    // Apply default dark mode class to html/body
    document.body.setAttribute('data-theme', 'dark');
  }

  /**
   * Switches active tab panel programmatically
   * @param {String} tabId - Target tab content ID
   */
  function setActiveTab(tabId) {
    tabs.forEach(t => {
      if (t.getAttribute('data-tab') === tabId) {
        t.classList.add('active');
      } else {
        t.classList.remove('active');
      }
    });

    tabContents.forEach(content => {
      if (content.id === tabId) {
        content.classList.add('active');
      } else {
        content.classList.remove('active');
      }
    });
  }

  /**
   * Toggles theme between dark and light mode
   */
  function toggleTheme() {
    isDarkMode = !isDarkMode;
    if (isDarkMode) {
      document.body.setAttribute('data-theme', 'dark');
      themeToggleBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
    } else {
      document.body.setAttribute('data-theme', 'light');
      themeToggleBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
    }
  }

  /**
   * Populate listing directories under category accordion panels
   * @param {String} category - Layer category code (e.g. tourist, heritage)
   * @param {Array} features - Array of GeoJSON features
   */
  function populateDirectory(category, features) {
    const listPanel = document.getElementById(`list-${category}`);
    if (!listPanel) return;

    listPanel.innerHTML = '';
    
    if (features.length === 0) {
      listPanel.innerHTML = '<div class="list-item"><span>No places available</span></div>';
      return;
    }

    features.forEach(feature => {
      const props = feature.properties;
      const id = props.id;
      const name = props.name;

      const item = document.createElement('div');
      item.className = 'list-item';
      item.innerHTML = `
        <span>${name}</span>
        <span class="badge">${props.category}</span>
      `;

      item.addEventListener('click', () => {
        // Trigger map zoom and detail display
        MapManager.selectFeatureById(id, category);
      });

      listPanel.appendChild(item);
    });
  }

  /**
   * Display comprehensive attribute values for a specific selected place
   * @param {String} id - Unique identifier of the clicked feature
   */
  function showDetails(id) {
    // Search within layers
    const feature = MapManager.getFeatureById(id);
    if (!feature) return;

    const props = feature.properties;
    const name = props.name || 'Unnamed Location';
    const category = props.category || 'POI';
    const desc = props.description || 'No description available.';
    const image = props.image_url || 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=400&q=80';
    const province = props.province || 'Gandaki';
    const district = props.district || 'Kaski';
    const facilities = props.nearby_facilities || 'None listed';

    // Style class
    let badgeClass = 'details-badge';
    if (category === 'Tourist Places') badgeClass += ' details-badge-tourist';
    else if (category === 'Heritage Sites') badgeClass += ' details-badge-heritage';
    else if (category === 'Trekking Sites') badgeClass += ' details-badge-trekking';
    else if (category === 'Hotels') badgeClass += ' details-badge-hotel';
    else if (category === 'Restaurants') badgeClass += ' details-badge-restaurant';

    // Generate custom markup
    let gridHTML = `
      <div class="details-grid-item"><strong>Category:</strong> <span>${category}</span></div>
      <div class="details-grid-item"><strong>District:</strong> <span>${district}</span></div>
      <div class="details-grid-item"><strong>Province:</strong> <span>${province}</span></div>
    `;

    // Add trekking specific stats
    if (props.difficulty) {
      gridHTML += `
        <div class="details-grid-item"><strong>Difficulty:</strong> <span>${props.difficulty}</span></div>
        <div class="details-grid-item"><strong>Distance:</strong> <span>${props.distance_km} km</span></div>
        <div class="details-grid-item"><strong>Duration:</strong> <span>${props.duration}</span></div>
      `;
    }

    placeDetailsCard.innerHTML = `
      <img src="${image}" alt="${name}" class="details-image" onerror="this.src='https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=400&q=80'">
      <div class="details-title-container">
        <h2 class="details-title">${name}</h2>
        <span class="${badgeClass}">${category}</span>
      </div>
      <p class="details-desc">${desc}</p>
      
      <div class="card" style="padding: 10px; margin-bottom: 12px; background: rgba(0,0,0,0.15)">
        <div class="details-list-grid">
          ${gridHTML}
        </div>
      </div>

      <div class="details-nearby-box">
        <h4><i class="fa-solid fa-bell-concierge"></i> Key Features & Facilities</h4>
        <p>${facilities}</p>
      </div>
    `;

    // Enable details tab and switch to it
    detailsTabBtn.disabled = false;
    setActiveTab('tab-details');
  }

  return {
    init: init,
    populateDirectory: populateDirectory,
    showDetails: showDetails,
    setActiveTab: setActiveTab
  };

})();
