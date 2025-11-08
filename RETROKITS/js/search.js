const retroKitsData = [
    {
        id: 1, name: "Brazil 1994 Home Kit", price: 129.99, era: "90s", type: "country", team: "Brazil", year: 1994,
        description: "The iconic World Cup winning shirt.", image: "assets/images/BR94.webp",
        keywords: "brazil 94 home ronaldo romario world cup"
    },
    {
        id: 2, name: "Germany 1990 Home Kit", price: 135.00, era: "90s", type: "country", team: "Germany", year: 1990,
        description: "Classic design from the Italia 90 victory.", image: "assets/images/GR90.jpeg",
        keywords: "germany 90 home world cup klinsmann matthäus"
    },
    {
        id: 3, name: "Man Utd 1999 Home Kit", price: 149.99, era: "90s", type: "club", team: "Man Utd", year: 1999,
        description: "Treble-winning home shirt.", image: "assets/images/MU94.jpg",
        keywords: "man utd 99 home treble beckham scholes"
    },
    {
        id: 4, name: "AC Milan 1989 Home Kit", price: 119.99, era: "80s", type: "club", team: "AC Milan", year: 1989,
        description: "Sacchi's dominant side European Cup winning kit.", image: "assets/images/AC07.webp",
        keywords: "ac milan 89 home gullit rijkaard van basten"
    },
    {
        id: 5, name: "France 1984 Home Kit", price: 95.00, era: "80s", type: "country", team: "France", year: 1984,
        description: "Platini's Euro 84 triumph kit.", image: "assets/images/FR98.webp",
        keywords: "france 84 home platini euro 84"
    },
    {
        id: 6, name: "Real Madrid 2002 Home Kit", price: 89.50, era: "00s", type: "club", team: "Real Madrid", year: 2002,
        description: "Galacticos era home kit.", image: "assets/images/RM02.jpeg",
        keywords: "real madrid 02 home zidane figo galacticos"
    },
    {
        id: 7, name: "Italy 1994 Away Kit", price: 110.00, era: "90s", type: "country", team: "Italy", year: 1994,
        description: "The classic white US World Cup kit.", image: "assets/images/IL94.jpeg",
        keywords: "italy 94 away world cup baggio"
    },
    {
        id: 8, name: "Barcelona 2006 Away Kit", price: 75.00, era: "00s", type: "club", team: "Barcelona", year: 2006,
        description: "Ronaldinho's Champions League winner kit.", image: "assets/images/BC03.jpg",
        keywords: "barcelona 06 home ronaldinho champions league"
    },
];

const kitsPerPage = 8;
let currentPage = 1;
let filteredKits = [];
let currentSearchQuery = '';

const searchInputField = document.getElementById('search-input-field');
const executeSearchBtn = document.getElementById('execute-search-btn');
const clearSearchBtn = document.getElementById('clear-search-btn');
const resultsGrid = document.getElementById('search-results-grid');
const countDisplay = document.getElementById('search-kit-count-display');
const sortBySelect = document.getElementById('search-sort-by');
const noResultsMessage = document.getElementById('no-results-message');
const noResultsQuerySpan = document.getElementById('no-results-query');
const filterToggleBtn = document.getElementById('search-filter-toggle-btn');
const filterOverlay = document.getElementById('search-filter-overlay');
const offcanvasFilter = document.getElementById('search-offcanvas-filter');
const closeFilterBtn = document.getElementById('search-close-filter-btn');
const filterForm = document.getElementById('search-product-filter-form');
const prevPageBtn = document.getElementById('search-prev-page-btn');
const nextPageBtn = document.getElementById('search-next-page-btn');
const pageStatusSpan = document.getElementById('search-page-status');

function renderKits(kitsToRender) {
    resultsGrid.innerHTML = '';

    const startIndex = (currentPage - 1) * kitsPerPage;
    const endIndex = startIndex + kitsPerPage;
    const pageKits = kitsToRender.slice(startIndex, endIndex);

    if (pageKits.length === 0) {

        resultsGrid.style.display = 'none';
        noResultsMessage.style.display = 'block';
        noResultsQuerySpan.textContent = currentSearchQuery || 'All Products';
    } else {

        resultsGrid.style.display = 'grid';
        noResultsMessage.style.display = 'none';

        pageKits.forEach(kit => {
            const card = document.createElement('a');
            card.href = `product-detail.html?id=${kit.id}`;
            card.className = 'kit-card';
            card.innerHTML = `
                <img src="${kit.image}" alt="${kit.name}">
                <h3>${kit.name}</h3>
                <span class="price">€${kit.price.toFixed(2)}</span>
            `;
            resultsGrid.appendChild(card);
        });
    }

    updatePaginationControls(kitsToRender.length);
}



function filterAndSortKits(query, filters, sortValue) {

    const normalizedQuery = query.toLowerCase().trim();
    let results = retroKitsData.filter(kit => {
        if (!normalizedQuery) return true;


        const searchableText = `${kit.name} ${kit.keywords} ${kit.team} ${kit.year}`.toLowerCase();
        return searchableText.includes(normalizedQuery);
    });


    const activeEras = filters.era || [];
    const activeTypes = filters.type || [];

    if (activeEras.length > 0) {
        results = results.filter(kit => activeEras.includes(kit.era) || activeEras.includes('WC'));
    }

    if (activeTypes.length > 0) {
        results = results.filter(kit => activeTypes.includes(kit.type));
    }


    results.sort((a, b) => {
        switch (sortValue) {
            case 'price-low':
                return a.price - b.price;
            case 'price-high':
                return b.price - a.price;
            case 'default':
            default:

                return a.id - b.id;
        }
    });

    filteredKits = results;
    currentPage = 1;
    countDisplay.textContent = `Showing ${results.length} Kits`;
    renderKits(filteredKits);
}

function updatePaginationControls(totalKits) {
    const totalPages = Math.ceil(totalKits / kitsPerPage);

    pageStatusSpan.textContent = `Page ${totalPages > 0 ? currentPage : 0} of ${totalPages}`;

    prevPageBtn.classList.toggle('disabled', currentPage === 1 || totalPages === 0);
    nextPageBtn.classList.toggle('disabled', currentPage === totalPages || totalPages === 0);
}

function handlePageChange(direction) {
    const totalPages = Math.ceil(filteredKits.length / kitsPerPage);
    let newPage = currentPage + direction;

    if (newPage >= 1 && newPage <= totalPages) {
        currentPage = newPage;
        renderKits(filteredKits);
        window.scrollTo(0, 0);
    }
}



function initializeSearchPage() {

    const urlParams = new URLSearchParams(window.location.search);
    const initialQuery = urlParams.get('q') || '';

    if (initialQuery) {
        searchInputField.value = initialQuery;
        currentSearchQuery = initialQuery;
        clearSearchBtn.style.display = 'inline';
    }

    const initialFilters = getActiveFilters();
    filterAndSortKits(currentSearchQuery, initialFilters, sortBySelect.value);


    searchInputField.addEventListener('input', () => {

        clearSearchBtn.style.display = searchInputField.value.length > 0 ? 'inline' : 'none';
    });

    searchInputField.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            handleSearchExecution();
        }
    });

    clearSearchBtn.addEventListener('click', () => {
        searchInputField.value = '';
        clearSearchBtn.style.display = 'none';
        handleSearchExecution();
    });


    sortBySelect.addEventListener('change', () => {
        filterAndSortKits(currentSearchQuery, getActiveFilters(), sortBySelect.value);
    });

    filterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        filterAndSortKits(currentSearchQuery, getActiveFilters(), sortBySelect.value);
        closeFilterSidebar();
    });

    filterForm.addEventListener('reset', () => {

        setTimeout(() => {
            filterAndSortKits(currentSearchQuery, getActiveFilters(), sortBySelect.value);
        }, 50);
    });

    filterToggleBtn.addEventListener('click', openFilterSidebar);
    closeFilterBtn.addEventListener('click', closeFilterSidebar);
    filterOverlay.addEventListener('click', closeFilterSidebar);
    prevPageBtn.addEventListener('click', (e) => {
        e.preventDefault();
        handlePageChange(-1);
    });
    nextPageBtn.addEventListener('click', (e) => {
        e.preventDefault();
        handlePageChange(1);
    });
}


function handleSearchExecution() {
    currentSearchQuery = searchInputField.value;
    filterAndSortKits(currentSearchQuery, getActiveFilters(), sortBySelect.value);
}

function getActiveFilters() {
    const filters = { era: [], type: [] };
    const formData = new FormData(filterForm);

    for (const [key, value] of formData.entries()) {
        if (filters[key]) {
            filters[key].push(value);
        }
    }
    return filters;
}

function openFilterSidebar() {
    offcanvasFilter.classList.add('open');
    filterOverlay.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeFilterSidebar() {
    offcanvasFilter.classList.remove('open');
    filterOverlay.style.display = 'none';
    document.body.style.overflow = '';
}

document.addEventListener('DOMContentLoaded', initializeSearchPage);


function loadContent(url, elementId) {
    fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.text();
        })
        .then(data => {
            document.getElementById(elementId).innerHTML = data;
        })
        .catch(error => {
            console.error(`Could not load ${url}:`, error);
        });
}


function loadComponent(url, elementSelector) {

    const targetElement = document.getElementById(elementSelector) || document.querySelector(elementSelector);

    if (!targetElement) {
        console.error(`Target element not found for selector: ${elementSelector}`);
        return;
    }

    fetch(url)
        .then(response => {
            if (!response.ok) {

                throw new Error(`HTTP error! Status: ${response.status} for ${url}`);
            }
            return response.text();
        })
        .then(data => {
            targetElement.innerHTML = data;
        })
        .catch(error => {
            console.error(`Error loading component from ${url}:`, error);
        });
}

function initializeGlobalComponents() {

    loadComponent('includes/header.html', 'main-header');

    loadComponent('includes/footer.html', 'footer');
}

document.addEventListener('DOMContentLoaded', initializeGlobalComponents); 