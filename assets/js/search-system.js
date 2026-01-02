
const searchData = {
    'index.html': {
        pageTitle: 'Home',
        items: [
            { type: 'game', title: 'Spider-Man 2', link: 'games.html#spider-man-2', category: 'Action' },
            { type: 'game', title: 'God of War Ragnarök', link: 'games.html#god-of-war', category: 'Action RPG' },
            { type: 'console', title: 'PlayStation 5', link: 'console.html#ps5', category: 'PlayStation' },
            { type: 'console', title: 'Xbox Series X', link: 'console.html#xbox-series-x', category: 'Xbox' },
            { type: 'console', title: 'Nintendo Switch OLED', link: 'console.html#switch-oled', category: 'Nintendo' },
            { type: 'article', title: 'Next-Gen Gaming Guide', link: 'about.html#guide', category: 'Guide' }
        ]
    },
    
    'console.html': {
        pageTitle: 'Consoles',
        items: [
            { type: 'console', title: 'PlayStation 5', link: 'playstation.html#ps5', category: 'PlayStation', brand: 'Sony', price: '$499' },
            { type: 'console', title: 'PS5 Digital Edition', link: 'playstation.html#ps5-digital', category: 'PlayStation', brand: 'Sony', price: '$399' },
            { type: 'console', title: 'Xbox Series X', link: 'xbox.html#xbox-series-x', category: 'Xbox', brand: 'Microsoft', price: '$499' },
            { type: 'console', title: 'Xbox Series S', link: 'xbox.html#xbox-series-s', category: 'Xbox', brand: 'Microsoft', price: '$299' },
            { type: 'console', title: 'Nintendo Switch OLED', link: 'nintendo.html#switch-oled', category: 'Nintendo', brand: 'Nintendo', price: '$349' },
            { type: 'console', title: 'Steam Deck', link: 'pcgaming.html#steam-deck', category: 'PC Gaming', brand: 'Valve', price: '$399' }
        ]
    },
    
    'games.html': {
        pageTitle: 'Games',
        items: [
            { type: 'game', title: 'Spider-Man 2', link: 'games.html#spider-man-2', category: 'Action', platform: 'PS5', price: '$69.99' },
            { type: 'game', title: 'God of War Ragnarök', link: 'games.html#god-of-war', category: 'Action RPG', platform: 'PS5', price: '$69.99' },
            { type: 'game', title: 'Elden Ring', link: 'games.html#elden-ring', category: 'RPG', platform: 'Multi', price: '$59.99' },
            { type: 'game', title: 'Call of Duty: Modern Warfare 3', link: 'games.html#cod-mw3', category: 'FPS', platform: 'Multi', price: '$69.99' },
            { type: 'game', title: 'Zelda: Tears of the Kingdom', link: 'games.html#zelda-tears', category: 'Adventure', platform: 'Switch', price: '$69.99' },
            { type: 'game', title: 'Forza Horizon 5', link: 'games.html#forza-horizon', category: 'Racing', platform: 'Xbox/PC', price: '$59.99' }
        ]
    },
    
    'playstation.html': {
        pageTitle: 'PlayStation',
        items: [
            { type: 'console', title: 'PlayStation 5', link: 'playstation.html#ps5', category: 'Console', price: '$499' },
            { type: 'console', title: 'PS5 Digital Edition', link: 'playstation.html#ps5-digital', category: 'Console', price: '$399' },
            { type: 'console', title: 'PlayStation 4 Pro', link: 'playstation.html#ps4-pro', category: 'Console', price: '$299' },
            { type: 'game', title: 'Spider-Man 2', link: 'games.html#spider-man-2', category: 'Exclusive', price: '$69.99' },
            { type: 'game', title: 'God of War Ragnarök', link: 'games.html#god-of-war', category: 'Exclusive', price: '$69.99' },
            { type: 'accessory', title: 'DualSense Controller', link: 'playstation.html#dualsense', category: 'Accessory', price: '$69.99' }
        ]
    },
    
    'xbox.html': {
        pageTitle: 'Xbox',
        items: [
            { type: 'console', title: 'Xbox Series X', link: 'xbox.html#xbox-series-x', category: 'Console', price: '$499' },
            { type: 'console', title: 'Xbox Series S', link: 'xbox.html#xbox-series-s', category: 'Console', price: '$299' },
            { type: 'console', title: 'Xbox One X', link: 'xbox.html#xbox-one-x', category: 'Console', price: '$249' },
            { type: 'game', title: 'Halo Infinite', link: 'games.html#halo-infinite', category: 'Exclusive', price: '$59.99' },
            { type: 'game', title: 'Forza Horizon 5', link: 'games.html#forza-horizon', category: 'Exclusive', price: '$59.99' },
            { type: 'service', title: 'Xbox Game Pass', link: 'xbox.html#game-pass', category: 'Subscription', price: '$9.99/month' }
        ]
    },
    
    'nintendo.html': {
        pageTitle: 'Nintendo',
        items: [
            { type: 'console', title: 'Nintendo Switch OLED', link: 'nintendo.html#switch-oled', category: 'Console', price: '$349' },
            { type: 'console', title: 'Nintendo Switch', link: 'nintendo.html#switch', category: 'Console', price: '$299' },
            { type: 'console', title: 'Switch Lite', link: 'nintendo.html#switch-lite', category: 'Console', price: '$199' },
            { type: 'game', title: 'Zelda: Tears of the Kingdom', link: 'games.html#zelda-tears', category: 'Exclusive', price: '$69.99' },
            { type: 'game', title: 'Super Mario Wonder', link: 'games.html#mario-wonder', category: 'Exclusive', price: '$59.99' },
            { type: 'game', title: 'Animal Crossing', link: 'games.html#animal-crossing', category: 'Exclusive', price: '$59.99' }
        ]
    },
    
    'compare.html': {
        pageTitle: 'Compare',
        items: [
            { type: 'comparison', title: 'PS5 vs Xbox Series X', link: 'compare.html#consoles', category: 'Console Comparison' },
            { type: 'comparison', title: 'Spider-Man 2 vs God of War', link: 'compare.html#games', category: 'Game Comparison' },
            { type: 'comparison', title: 'Switch OLED vs Steam Deck', link: 'compare.html#handhelds', category: 'Handheld Comparison' },
            { type: 'tool', title: 'Price Comparison Tool', link: 'compare.html#price-tool', category: 'Tool' },
            { type: 'tool', title: 'Spec Comparison Tool', link: 'compare.html#spec-tool', category: 'Tool' }
        ]
    },
    
    'about.html': {
        pageTitle: 'About',
        items: [
            { type: 'info', title: 'Company History', link: 'about.html#history', category: 'Information' },
            { type: 'info', title: 'Our Team', link: 'about.html#team', category: 'Information' },
            { type: 'info', title: 'Mission & Vision', link: 'about.html#mission', category: 'Information' },
            { type: 'stat', title: '10 Years Experience', link: 'about.html#stats', category: 'Statistics' },
            { type: 'stat', title: '50,000+ Gamers', link: 'about.html#stats', category: 'Statistics' }
        ]
    },
    
    'contact.html': {
        pageTitle: 'Contact',
        items: [
            { type: 'contact', title: 'Email Support', link: 'contact.html#email', category: 'Contact Method' },
            { type: 'contact', title: 'Phone Number', link: 'contact.html#phone', category: 'Contact Method' },
            { type: 'contact', title: 'Visit Our Office', link: 'contact.html#location', category: 'Contact Method' },
            { type: 'form', title: 'Contact Form', link: 'contact.html#form', category: 'Form' },
            { type: 'social', title: 'Facebook Page', link: 'contact.html#social', category: 'Social Media' },
            { type: 'social', title: 'Instagram Profile', link: 'contact.html#social', category: 'Social Media' }
        ]
    }
};


function getCurrentPage() {
    const path = window.location.pathname;
    const page = path.split('/').pop();
    return page || 'index.html';
}


function performSearch(query) {
    const currentPage = getCurrentPage();
    const pageData = searchData[currentPage] || searchData['index.html'];
    
    if (!query.trim()) {
        clearSearchResults();
        return;
    }
    
    const searchTerm = query.toLowerCase();
    const results = pageData.items.filter(item => 
        item.title.toLowerCase().includes(searchTerm) ||
        item.category.toLowerCase().includes(searchTerm) ||
        (item.type && item.type.toLowerCase().includes(searchTerm)) ||
        (item.platform && item.platform.toLowerCase().includes(searchTerm)) ||
        (item.brand && item.brand.toLowerCase().includes(searchTerm))
    );
    
    displaySearchResults(results, pageData.pageTitle);
}


function displaySearchResults(results, pageTitle) {
    const searchResults = document.getElementById('searchResults');
    if (!searchResults) return;
    
    if (results.length === 0) {
        searchResults.innerHTML = `
            <div class="search-no-results">
                <i class="bi bi-search"></i>
                <p>No results found for your search</p>
                <small>Try different keywords</small>
            </div>
        `;
        searchResults.style.display = 'block';
        return;
    }
    
    let html = `
        <div class="search-results-header">
            <h6>Search Results (${results.length})</h6>
            <small>Searching in: ${pageTitle}</small>
        </div>
    `;
    
    results.forEach(item => {
        html += `
            <a href="${item.link}" class="search-result-item">
                <div class="search-result-icon">
                    <i class="bi ${getIconForType(item.type)}"></i>
                </div>
                <div class="search-result-content">
                    <h6>${item.title}</h6>
                    <div class="search-result-meta">
                        <span class="search-result-category">${item.category}</span>
                        ${item.price ? `<span class="search-result-price">${item.price}</span>` : ''}
                        ${item.platform ? `<span class="search-result-platform">${item.platform}</span>` : ''}
                    </div>
                </div>
                <div class="search-result-arrow">
                    <i class="bi bi-chevron-right"></i>
                </div>
            </a>
        `;
    });
    
    searchResults.innerHTML = html;
    searchResults.style.display = 'block';
}

// Get icon based on item type
function getIconForType(type) {
    const icons = {
        'game': 'bi-controller',
        'console': 'bi-cpu',
        'accessory': 'bi-headset',
        'service': 'bi-cloud',
        'comparison': 'bi-bar-chart',
        'tool': 'bi-tools',
        'info': 'bi-info-circle',
        'stat': 'bi-graph-up',
        'contact': 'bi-telephone',
        'form': 'bi-card-text',
        'social': 'bi-share',
        'article': 'bi-newspaper'
    };
    return icons[type] || 'bi-search';
}

// Clear search results
function clearSearchResults() {
    const searchResults = document.getElementById('searchResults');
    if (searchResults) {
        searchResults.style.display = 'none';
        searchResults.innerHTML = '';
    }
}


document.addEventListener('DOMContentLoaded', function() {

    if (!document.getElementById('searchResults')) {
        const searchResults = document.createElement('div');
        searchResults.id = 'searchResults';
        searchResults.className = 'search-results-container';
        document.body.appendChild(searchResults);
    }
    
   
    document.querySelectorAll('input[type="search"], .search-input').forEach(input => {
        input.addEventListener('input', function() {
            performSearch(this.value);
        });
        
        input.addEventListener('focus', function() {
            if (this.value.trim()) {
                performSearch(this.value);
            }
        });
        
        input.addEventListener('blur', function() {
            
            setTimeout(() => {
                clearSearchResults();
            }, 200);
        });
    });
    

    document.querySelectorAll('.btn-search, button[type="submit"]').forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const searchInput = this.closest('form').querySelector('input[type="search"], .search-input');
            if (searchInput && searchInput.value.trim()) {
                performSearch(searchInput.value);
              
            }
        });
    });
    
   
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.search-input') && !e.target.closest('#searchResults')) {
            clearSearchResults();
        }
    });
});


async function loadSearchData(page) {
    try {
        const response = await fetch(`assets/data/search-${page}.json`);
        return await response.json();
    } catch (error) {
        console.error('Error loading search data:', error);
        return { items: [] };
    }
}


document.addEventListener('DOMContentLoaded', function() {
    const searchForm = document.getElementById('searchForm');
    const searchInput = document.getElementById('searchInput');

    if (searchForm && searchInput) {

        searchForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const searchTerm = searchInput.value.trim().toLowerCase();
            
            if (searchTerm) {
                performSearch(searchTerm);
            }
        });


        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.trim().toLowerCase();
            if (searchTerm.length > 2) {
                showSearchSuggestions(searchTerm);
            } else {
                clearSuggestions();
            }
        });

       
        document.addEventListener('click', function(e) {
            if (!e.target.closest('.search-container')) {
                clearSuggestions();
            }
        });
    }


    function performSearch(searchTerm) {
        console.log(`Searching for: ${searchTerm}`);
        
       
        const consoleCards = document.querySelectorAll('.nintendo-console-card');
        let foundResults = false;

        consoleCards.forEach(card => {
            const title = card.querySelector('.card-title').textContent.toLowerCase();
            const description = card.querySelector('.card-text').textContent.toLowerCase();
            const features = card.querySelectorAll('.feature-badge');
            let featureText = '';
            features.forEach(feature => {
                featureText += feature.textContent.toLowerCase() + ' ';
            });

          
            if (title.includes(searchTerm) || 
                description.includes(searchTerm) || 
                featureText.includes(searchTerm)) {
                card.style.display = 'block';
                card.classList.add('search-highlight');
                foundResults = true;
                
                // Animate the found card
                card.style.animation = 'pulse 0.5s';
                setTimeout(() => {
                    card.style.animation = '';
                }, 500);
            } else {
                card.style.display = 'none';
                card.classList.remove('search-highlight');
            }
        });


        const container = document.querySelector('.nintendo-consoles .container');
        let noResultsMsg = document.getElementById('noResultsMessage');
        
        if (!foundResults) {
            if (!noResultsMsg) {
                noResultsMsg = document.createElement('div');
                noResultsMsg.id = 'noResultsMessage';
                noResultsMsg.className = 'alert alert-info text-center mt-4';
                noResultsMsg.innerHTML = `
                    <h4>No results found for "${searchTerm}"</h4>
                    <p>Try searching with different keywords or browse all consoles.</p>
                    <button class="btn btn-secondary mt-2" onclick="clearSearch()">Clear Search</button>
                `;
                container.appendChild(noResultsMsg);
            }
        } else if (noResultsMsg) {
            noResultsMsg.remove();
        }
    }

 
    function showSearchSuggestions(searchTerm) {
        // Remove existing suggestions
        clearSuggestions();

        
        const suggestionsContainer = document.createElement('div');
        suggestionsContainer.className = 'search-suggestions';
        suggestionsContainer.style.cssText = `
            position: absolute;
            background: white;
            border: 1px solid #ddd;
            border-radius: 5px;
            width: 100%;
            max-width: 400px;
            max-height: 300px;
            overflow-y: auto;
            z-index: 1000;
            box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        `;

      
        const suggestions = getSearchSuggestions(searchTerm);
        
        if (suggestions.length > 0) {
            suggestions.forEach(suggestion => {
                const suggestionItem = document.createElement('div');
                suggestionItem.className = 'suggestion-item';
                suggestionItem.style.cssText = `
                    padding: 10px 15px;
                    cursor: pointer;
                    border-bottom: 1px solid #eee;
                    transition: background-color 0.2s;
                `;
                suggestionItem.innerHTML = `
                    <i class="bi bi-search me-2"></i>
                    <span>${suggestion}</span>
                `;
                
                suggestionItem.addEventListener('mouseover', function() {
                    this.style.backgroundColor = '#f8f9fa';
                });
                
                suggestionItem.addEventListener('mouseout', function() {
                    this.style.backgroundColor = '';
                });
                
                suggestionItem.addEventListener('click', function() {
                    searchInput.value = suggestion;
                    performSearch(suggestion);
                    clearSuggestions();
                });
                
                suggestionsContainer.appendChild(suggestionItem);
            });

            // Position suggestions below search input
            const searchContainer = searchInput.parentElement;
            suggestionsContainer.style.top = (searchInput.offsetHeight + 5) + 'px';
            suggestionsContainer.style.left = '0';
            searchContainer.style.position = 'relative';
            searchContainer.appendChild(suggestionsContainer);
        }
    }

 
    function getSearchSuggestions(searchTerm) {
        const allSuggestions = [
            'switch oled',
            'nintendo switch',
            'switch lite',
            '3ds xl',
            'wii u',
            'wii',
            'hybrid gaming',
            'handheld',
            'motion controls',
            'oled display',
            'family friendly',
            'nintendo',
            'console',
            'gaming'
        ];

        return allSuggestions.filter(suggestion => 
            suggestion.toLowerCase().includes(searchTerm)
        ).slice(0, 5); // Limit to 5 suggestions
    }

   
    function clearSuggestions() {
        const suggestions = document.querySelectorAll('.search-suggestions');
        suggestions.forEach(suggestion => suggestion.remove());
    }

    window.clearSearch = function() {
        searchInput.value = '';
        const consoleCards = document.querySelectorAll('.nintendo-console-card');
        consoleCards.forEach(card => {
            card.style.display = 'block';
            card.classList.remove('search-highlight');
        });
        
        const noResultsMsg = document.getElementById('noResultsMessage');
        if (noResultsMsg) {
            noResultsMsg.remove();
        }
        
        clearSuggestions();
    }

 
    const style = document.createElement('style');
    style.textContent = `
        .search-highlight {
            border: 2px solid #ff6b6b !important;
            box-shadow: 0 0 20px rgba(255, 107, 107, 0.3) !important;
            transform: scale(1.02);
            transition: all 0.3s ease;
        }
        
        .suggestion-item:hover {
            background-color: #f8f9fa;
        }
        
        @keyframes pulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.05); }
            100% { transform: scale(1); }
        }
    `;
    document.head.appendChild(style);
});
// assets/js/search-system.js - Universal Search System for All Pages
document.addEventListener('DOMContentLoaded', function() {
    const searchForm = document.getElementById('searchForm');
    const searchInput = document.getElementById('searchInput');
    
    // Determine current page type for better suggestions
    const currentPage = getCurrentPageType();
    
    if (searchForm && searchInput) {
        // Search form submission
        searchForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const searchTerm = searchInput.value.trim().toLowerCase();
            
            if (searchTerm) {
                performSearch(searchTerm, currentPage);
                saveRecentSearch(searchTerm);
            }
        });
        
        // Real-time search suggestions
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.trim().toLowerCase();
            if (searchTerm.length > 1) {
                showSearchSuggestions(searchTerm, currentPage);
            } else {
                clearSuggestions();
            }
        });
        
        // Keyboard shortcuts
        document.addEventListener('keydown', function(e) {
            // Ctrl + K to focus search
            if ((e.ctrlKey && e.key === 'k') || e.key === '/') {
                e.preventDefault();
                searchInput.focus();
            }
            
            // Escape to clear
            if (e.key === 'Escape' && document.querySelector('.search-suggestions')) {
                clearSuggestions();
            }
        });
        
        // Click outside to close suggestions
        document.addEventListener('click', function(e) {
            if (!e.target.closest('.search-container')) {
                clearSuggestions();
            }
        });
        
        // Add search hint
        searchInput.placeholder = `Search ${getSearchPlaceholder(currentPage)}...`;
        searchInput.title = "Press Ctrl+K or / to focus search";
    }
    
    // Get current page type
    function getCurrentPageType() {
        const path = window.location.pathname;
        if (path.includes('nintendo')) return 'nintendo';
        if (path.includes('xbox')) return 'xbox';
        if (path.includes('playstation')) return 'playstation';
        if (path.includes('pcgaming')) return 'pcgaming';
        if (path.includes('console')) return 'all';
        return 'general';
    }
    
    // Get appropriate placeholder
    function getSearchPlaceholder(pageType) {
        switch(pageType) {
            case 'nintendo': return 'Nintendo consoles';
            case 'xbox': return 'Xbox consoles';
            case 'playstation': return 'PlayStation consoles';
            case 'pcgaming': return 'PC gaming systems';
            case 'all': return 'all consoles';
            default: return 'games, consoles';
        }
    }
    
    // Perform search function
    function performSearch(searchTerm, pageType) {
        console.log(`Searching for "${searchTerm}" on ${pageType} page`);
        
        let searchResults = 0;
        let searchElements = [];
        
        // Determine what to search based on page type
        switch(pageType) {
            case 'nintendo':
                searchElements = document.querySelectorAll('.nintendo-console-card');
                break;
            case 'xbox':
                searchElements = document.querySelectorAll('.xbox-console-card');
                break;
            case 'playstation':
                searchElements = document.querySelectorAll('.ps-console-card');
                break;
            case 'pcgaming':
                searchElements = document.querySelectorAll('.pcgaming-system-card');
                break;
            default:
                // For generic pages, search all cards
                searchElements = document.querySelectorAll('.game-card');
        }
        
        // Hide all elements first
        searchElements.forEach(element => {
            element.style.display = 'none';
            element.classList.remove('search-highlight');
        });
        
        // Search in each element
        searchElements.forEach(element => {
            const searchText = getSearchableText(element, pageType);
            
            if (searchText.toLowerCase().includes(searchTerm)) {
                element.style.display = 'block';
                element.classList.add('search-highlight');
                searchResults++;
                
                // Add animation
                element.style.animation = 'fadeIn 0.5s ease';
            }
        });
        
        // Show search results message
        showSearchResultsMessage(searchResults, searchTerm);
    }
    
    // Get searchable text from element
    function getSearchableText(element, pageType) {
        let text = '';
        
        // Title
        const title = element.querySelector('.card-title');
        if (title) text += title.textContent + ' ';
        
        // Description
        const description = element.querySelector('.card-text');
        if (description) text += description.textContent + ' ';
        
        // Features
        const features = element.querySelectorAll('.feature-badge');
        features.forEach(feature => {
            text += feature.textContent + ' ';
        });
        
        // Console badge
        const badge = element.querySelector('.console-badge');
        if (badge) text += badge.textContent + ' ';
        
        // Price
        const price = element.querySelector('.price-badge');
        if (price) text += price.textContent + ' ';
        
        return text;
    }
    
    // Show search suggestions
    function showSearchSuggestions(searchTerm, pageType) {
        clearSuggestions();
        
        const suggestions = getSuggestions(searchTerm, pageType);
        
        if (suggestions.length > 0) {
            const suggestionsContainer = document.createElement('div');
            suggestionsContainer.className = 'search-suggestions';
            
            suggestions.forEach(suggestion => {
                const suggestionItem = document.createElement('div');
                suggestionItem.className = 'suggestion-item';
                suggestionItem.innerHTML = `
                    <i class="bi bi-search"></i>
                    <span>${suggestion.text}</span>
                `;
                
                suggestionItem.addEventListener('click', function() {
                    searchInput.value = suggestion.text;
                    performSearch(suggestion.text, pageType);
                    clearSuggestions();
                });
                
                suggestionsContainer.appendChild(suggestionItem);
            });
            
            // Add to search container
            const searchContainer = searchForm.querySelector('.search-container') || searchForm;
            searchContainer.style.position = 'relative';
            searchContainer.appendChild(suggestionsContainer);
        }
    }
    
    // Get suggestions based on page type
    function getSuggestions(searchTerm, pageType) {
        let allSuggestions = [];
        
        // Common suggestions
        const commonSuggestions = [
            {text: 'gaming', category: 'general'},
            {text: 'console', category: 'general'},
            {text: '4k', category: 'general'},
            {text: 'ray tracing', category: 'general'},
            {text: 'ssd', category: 'general'}
        ];
        
        // Page-specific suggestions
        const pageSuggestions = {
            nintendo: [
                {text: 'switch oled', category: 'console'},
                {text: 'nintendo switch', category: 'console'},
                {text: 'switch lite', category: 'console'},
                {text: 'wii u', category: 'console'},
                {text: '3ds', category: 'console'},
                {text: 'hybrid gaming', category: 'feature'},
                {text: 'handheld', category: 'feature'},
                {text: 'mario', category: 'game'},
                {text: 'zelda', category: 'game'}
            ],
            xbox: [
                {text: 'xbox series x', category: 'console'},
                {text: 'xbox series s', category: 'console'},
                {text: 'xbox one x', category: 'console'},
                {text: 'xbox one s', category: 'console'},
                {text: 'xbox 360', category: 'console'},
                {text: 'game pass', category: 'feature'},
                {text: 'xbox live', category: 'feature'},
                {text: 'halo', category: 'game'},
                {text: 'forza', category: 'game'}
            ],
            playstation: [
                {text: 'ps5', category: 'console'},
                {text: 'ps5 digital', category: 'console'},
                {text: 'ps4 pro', category: 'console'},
                {text: 'ps4 slim', category: 'console'},
                {text: 'ps3', category: 'console'},
                {text: 'playstation plus', category: 'feature'},
                {text: 'dualsense', category: 'feature'},
                {text: 'spider-man', category: 'game'},
                {text: 'god of war', category: 'game'}
            ],
            pcgaming: [
                {text: 'gaming pc', category: 'system'},
                {text: 'gaming laptop', category: 'system'},
                {text: 'steam deck', category: 'system'},
                {text: 'rtx 4090', category: 'component'},
                {text: 'ryzen 7', category: 'component'},
                {text: 'customizable', category: 'feature'},
                {text: 'high refresh rate', category: 'feature'},
                {text: 'steam', category: 'platform'}
            ]
        };
        
        // Combine suggestions
        allSuggestions = [...commonSuggestions];
        if (pageSuggestions[pageType]) {
            allSuggestions = [...allSuggestions, ...pageSuggestions[pageType]];
        }
        
        // Filter by search term
        return allSuggestions.filter(suggestion =>
            suggestion.text.toLowerCase().includes(searchTerm)
        ).slice(0, 8); // Limit to 8 suggestions
    }
    
    // Show search results message
    function showSearchResultsMessage(resultsCount, searchTerm) {
        // Remove existing message
        const existingMessage = document.getElementById('searchResultsMessage');
        if (existingMessage) existingMessage.remove();
        
        const existingNoResults = document.getElementById('noResultsMessage');
        if (existingNoResults) existingNoResults.remove();
        
        // Find container to insert message
        let container = document.querySelector('.container');
        if (!container && document.querySelector('.nintendo-consoles')) {
            container = document.querySelector('.nintendo-consoles .container');
        }
        
        if (container) {
            if (resultsCount > 0) {
                // Show results count
                const resultsMessage = document.createElement('div');
                resultsMessage.id = 'searchResultsMessage';
                resultsMessage.className = 'alert alert-success mt-4';
                resultsMessage.innerHTML = `
                    <div class="d-flex justify-content-between align-items-center">
                        <div>
                            <strong>${resultsCount}</strong> results found for "<strong>${searchTerm}</strong>"
                        </div>
                        <button class="btn btn-sm btn-outline-secondary" onclick="clearSearch()">
                            Clear Search
                        </button>
                    </div>
                `;
                
                // Insert after title or at top of container
                const title = container.querySelector('.gaming-title');
                if (title) {
                    title.parentNode.insertBefore(resultsMessage, title.nextSibling);
                } else {
                    container.insertBefore(resultsMessage, container.firstChild);
                }
            } else {
                // No results found
                const noResultsMessage = document.createElement('div');
                noResultsMessage.id = 'noResultsMessage';
                noResultsMessage.className = 'alert alert-info text-center mt-4';
                noResultsMessage.innerHTML = `
                    <h4><i class="bi bi-search me-2"></i>No results found for "${searchTerm}"</h4>
                    <p class="mb-3">Try searching with different keywords:</p>
                    <div class="mb-3">
                        <button class="btn btn-outline-primary btn-sm m-1" onclick="quickSearch('console')">console</button>
                        <button class="btn btn-outline-primary btn-sm m-1" onclick="quickSearch('gaming')">gaming</button>
                        <button class="btn btn-outline-primary btn-sm m-1" onclick="quickSearch('4k')">4k</button>
                    </div>
                    <button class="btn btn-secondary" onclick="clearSearch()">
                        <i class="bi bi-x-circle me-1"></i> Clear Search
                    </button>
                `;
                
                // Insert at top of container
                const row = container.querySelector('.row');
                if (row) {
                    container.insertBefore(noResultsMessage, row);
                } else {
                    container.appendChild(noResultsMessage);
                }
            }
        }
    }
    
    // Clear suggestions
    function clearSuggestions() {
        const suggestions = document.querySelectorAll('.search-suggestions');
        suggestions.forEach(suggestion => suggestion.remove());
    }
    
    // Save recent search to localStorage
    function saveRecentSearch(searchTerm) {
        let recentSearches = JSON.parse(localStorage.getItem('tingoline_recent_searches')) || [];
        
        // Remove if already exists
        recentSearches = recentSearches.filter(item => item !== searchTerm);
        
        // Add to beginning
        recentSearches.unshift(searchTerm);
        
        // Keep only last 5 searches
        recentSearches = recentSearches.slice(0, 5);
        
        localStorage.setItem('tingoline_recent_searches', JSON.stringify(recentSearches));
    }
    
    // Clear search function (accessible globally)
    window.clearSearch = function() {
        if (searchInput) {
            searchInput.value = '';
        }
        
        // Show all elements
        const hiddenElements = document.querySelectorAll('.game-card, .nintendo-console-card, .xbox-console-card, .ps-console-card, .pcgaming-system-card');
        hiddenElements.forEach(element => {
            element.style.display = 'block';
            element.classList.remove('search-highlight');
        });
        
        // Remove messages
        const resultsMessage = document.getElementById('searchResultsMessage');
        if (resultsMessage) resultsMessage.remove();
        
        const noResultsMessage = document.getElementById('noResultsMessage');
        if (noResultsMessage) noResultsMessage.remove();
        
        clearSuggestions();
    }
    
    // Quick search function
    window.quickSearch = function(term) {
        if (searchInput) {
            searchInput.value = term;
            performSearch(term, getCurrentPageType());
        }
    }
});