/**
 * Search Module
 * Implements real-time text search with autocomplete lists for spatial features
 */

const SearchManager = (function() {
  
  let searchInput, searchResults, clearBtn;

  /**
   * Initializes search bindings
   */
  function init() {
    searchInput = document.getElementById('search-input');
    searchResults = document.getElementById('search-results');
    clearBtn = document.getElementById('search-clear');

    searchInput.addEventListener('input', handleSearchInput);
    clearBtn.addEventListener('click', clearSearch);

    // Hide search results when clicking elsewhere
    document.addEventListener('click', (e) => {
      if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
        searchResults.style.display = 'none';
      }
    });
  }

  /**
   * Processes input changes and builds autocomplete items
   */
  function handleSearchInput() {
    const query = searchInput.value.trim().toLowerCase();

    if (query === '') {
      clearSearch();
      return;
    }

    clearBtn.style.display = 'block';

    // Retrieve all features from map manager
    const allFeatures = MapManager.getAllPOIFeatures();
    
    // Filter matching features
    const matches = allFeatures.filter(f => 
      f.properties.name.toLowerCase().includes(query) ||
      (f.properties.description && f.properties.description.toLowerCase().includes(query))
    );

    renderResults(matches);
  }

  /**
   * Render filtered search items in dropdown
   * @param {Array} matches - Filtered GeoJSON features
   */
  function renderResults(matches) {
    searchResults.innerHTML = '';

    if (matches.length === 0) {
      searchResults.innerHTML = '<div class="search-result-item" style="color: var(--text-muted);">No places found.</div>';
      searchResults.style.display = 'block';
      return;
    }

    // Limit search list to 8 entries for clean aesthetics
    const displayList = matches.slice(0, 8);

    displayList.forEach(feature => {
      const props = feature.properties;
      
      const item = document.createElement('div');
      item.className = 'search-result-item';
      item.innerHTML = `
        <div class="result-name">${props.name}</div>
        <div class="result-cat">${props.category}</div>
      `;

      item.addEventListener('click', () => {
        // Zoom and trigger selection in MapManager
        MapManager.selectFeatureById(props.id, getCategoryCode(props.category));
        searchResults.style.display = 'none';
      });

      searchResults.appendChild(item);
    });

    searchResults.style.display = 'block';
  }

  /**
   * Translates category names into layer keys
   */
  function getCategoryCode(category) {
    switch (category) {
      case 'Tourist Places': return 'tourist';
      case 'Heritage Sites': return 'heritage';
      case 'Trekking Sites': return 'trekking';
      case 'Hotels': return 'hotels';
      case 'Restaurants': return 'restaurants';
      default: return '';
    }
  }

  /**
   * Clears search values and resets dropdown
   */
  function clearSearch() {
    searchInput.value = '';
    searchResults.innerHTML = '';
    searchResults.style.display = 'none';
    clearBtn.style.display = 'none';
  }

  return {
    init: init
  };

})();
