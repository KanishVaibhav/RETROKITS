document.addEventListener('DOMContentLoaded', () => {

    const headerPlaceholder = document.getElementById('dynamic-header');
    const footerPlaceholder = document.getElementById('dynamic-footer');

    function loadHTML(url, element) {
        if (!element) return;

        fetch(url)
            .then(response => {
                if (!response.ok) {
                    throw new Error(`HTTP error! Status: ${response.status}`);
                }
                return response.text();
            })
            .then(data => {
                element.innerHTML = data;
                if (url.includes('header.html')) {
                    updateCartCount();
                }
            })
            .catch(error => {
                console.error(`Could not load ${url}:`, error);
                element.innerHTML = `<p style="text-align:center; color:var(--color-accent);">Error loading content.</p>`;
            });
    }

    loadHTML('includes/header.html', headerPlaceholder);
    loadHTML('includes/footer.html', footerPlaceholder);


    function updateCartCount() {
        const cartCountElement = document.querySelector('.cart-count');
        if (cartCountElement) {

            let cartItems = localStorage.getItem('cartCount') || 3;
            cartCountElement.textContent = cartItems;
        }
    }

    if (document.querySelector('.product-listing-page')) {

        const KITS_PER_PAGE = 12;
        let currentPage = 1;

        const mockKits = Array.from({ length: 48 }, (_, i) => ({
            id: i + 1,
            name: `Retro Kit ${i + 1}`,
            price: (Math.random() * 50 + 50).toFixed(2),
            year: ['90s', '80s', '70s'][Math.floor(Math.random() * 3)],
            team: i % 2 === 0 ? 'National' : 'Club'
        }));

        let filteredKits = mockKits;

        const kitContainer = document.getElementById('kit-container');
        const pageNumberSpan = document.getElementById('page-number');
        const prevButton = document.getElementById('prev-page');
        const nextButton = document.getElementById('next-page');
        const filterYear = document.getElementById('filter-year');
        const filterTeam = document.getElementById('filter-team');
        const sortBy = document.getElementById('sort-by');

        function renderKits() {
            const start = (currentPage - 1) * KITS_PER_PAGE;
            const end = start + KITS_PER_PAGE;
            const kitsToRender = filteredKits.slice(start, end);

            kitContainer.innerHTML = '';

            kitsToRender.forEach(kit => {
                const card = document.createElement('div');
                card.className = 'kit-card';
                card.innerHTML = `
                    <img src="images/placeholder-kit-${kit.id}.jpg" alt="${kit.name}">
                    <h3>${kit.name} (${kit.year})</h3>
                    <p class="price">$${kit.price}</p>
                    <button class="add-to-cart">View Details</button>
                `;
                kitContainer.appendChild(card);
            });

            updatePaginationControls();
        }

        function applyFiltersAndSort() {
            let tempKits = [...mockKits];

            const yearFilter = filterYear.value;
            const teamFilter = filterTeam.value;

            if (yearFilter !== 'all') {
                tempKits = tempKits.filter(kit => kit.year === yearFilter);
            }
            if (teamFilter !== 'all') {
                tempKits = tempKits.filter(kit => kit.team.toLowerCase() === teamFilter.toLowerCase());
            }
            const sortMethod = sortBy.value;
            if (sortMethod === 'price-asc') {
                tempKits.sort((a, b) => parseFloat(a.price) - parseFloat(b.price));
            } else if (sortMethod === 'price-desc') {
                tempKits.sort((a, b) => parseFloat(b.price) - parseFloat(a.price));
            }


            filteredKits = tempKits;
            currentPage = 1;
            renderKits();
        }

        function updatePaginationControls() {
            const totalPages = Math.ceil(filteredKits.length / KITS_PER_PAGE);

            pageNumberSpan.textContent = `Page ${currentPage} of ${totalPages}`;

            prevButton.disabled = currentPage === 1;
            nextButton.disabled = currentPage === totalPages || totalPages === 0;
        }

        prevButton.addEventListener('click', () => {
            if (currentPage > 1) {
                currentPage--;
                renderKits();
            }
        });

        nextButton.addEventListener('click', () => {
            const totalPages = Math.ceil(filteredKits.length / KITS_PER_PAGE);
            if (currentPage < totalPages) {
                currentPage++;
                renderKits();
            }
        });

        filterYear.addEventListener('change', applyFiltersAndSort);
        filterTeam.addEventListener('change', applyFiltersAndSort);
        sortBy.addEventListener('change', applyFiltersAndSort);

        if (kitContainer) {

            const params = new URLSearchParams(window.location.search);
            if (params.get('collection') === 'club_legends') {
                filterTeam.value = 'club';
            } else if (params.get('collection') === 'world_cup') {
                filterTeam.value = 'national';
            }

            applyFiltersAndSort();
        }

    }

});

const backToTopBtn = document.getElementById('backToTopBtn');

window.addEventListener('scroll', () => {
    if (backToTopBtn) {
        if (window.scrollY > 300) {
            backToTopBtn.style.display = 'block';
        } else {
            backToTopBtn.style.display = 'none';
        }
    }
});

if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

function loadComponent(url, elementId) {
    const targetElement = document.getElementById(elementId);

    if (!targetElement) {
        console.error(`Target element not found for ID: ${elementId}`);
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
    loadComponent('includes/header.html', 'header-placeholder');
    loadComponent('includes/footer.html', 'footer-placeholder');
}
document.addEventListener('DOMContentLoaded', initializeGlobalComponents);