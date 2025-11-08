
const products = [
    {
        id: 1,
        title: "Brazil 1994 Home",
        era: "90s",
        team: "national",
        condition: "mint",
        price: 129.99,
        size: "L",
        image: "assets/images/BR94.webp",
        description: "The iconic shirt worn during their 1994 World Cup victory. A true classic, featuring the legendary four stars.",
        details: "Official Nike reproduction. Perfect collector condition."
    },
    {
        id: 2,
        title: "Man Utd 1994 Treble",
        era: "90s",
        team: "club",
        condition: "excellent",
        price: 149.99,
        size: "M",
        image: "assets/images/MU94.jpg",
        description: "Home shirt from the famous 1999 Treble season. Worn by Beckham, Scholes, and the class of '92.",
        details: "Original kit, minor wear consistent with age. Great collectible."
    },
    {
        id: 3,
        title: "AC Milan 2007 Away",
        era: "2000s",
        team: "club",
        condition: "worn",
        price: 119.99,
        size: "XL",
        image: "assets/images/AC07.webp",
        description: "Worn during the season they lifted the Champions League trophy in Athens. Prime Kaka era.",
        details: "Good condition, some fading on sponsor logo. Priced accordingly."
    },
    {
        id: 4,
        title: "Germany 1990 Home",
        era: "90s",
        team: "national",
        condition: "mint",
        price: 135.00,
        size: "S",
        image: "assets/images/GR90.jpeg",
        description: "The unmistakable design from the 1990 World Cup victory. An absolute must-have for collectors.",
        details: "New with tags (NWT). Flawless condition."
    },
    {
        id: 5,
        title: "Arsenal 2003 Home",
        era: "2000s",
        team: "club",
        condition: "excellent",
        price: 99.99,
        size: "L",
        image: "assets/images/AR03.webp",
        description: "The famous 'Invincibles' home shirt. Worn by Henry and Vieira in their unbeaten season.",
        details: "Excellent condition, bright colours, minor bobbles."
    },
    {
        id: 6,
        title: "Real Madrid 2002 Away",
        era: "2000s",
        team: "club",
        condition: "worn",
        price: 105.00,
        size: "M",
        image: "assets/images/RM02.jpeg",
        description: "Shirt from the Galacticos era, including Zidane's famous volley goal in the Champions League final.",
        details: "Worn condition, some light marks. Still highly wearable."
    },
    {
        id: 7,
        title: "Liverpool 1995 Home",
        era: "90s",
        team: "club",
        condition: "mint",
        price: 160.00,
        size: "XL",
        image: "assets/images/LP95.webp",
        description: "Classic home shirt featuring the highly sought-after green trim and sponsor.",
        details: "Mint, deadstock condition. Rare find in this size."
    },
    {
        id: 8,
        title: "France 1998 Home",
        era: "90s",
        team: "national",
        condition: "excellent",
        price: 175.00,
        size: "L",
        image: "assets/images/FR98.webp",
        description: "The shirt worn by Zidane and Thuram as France won the World Cup on home soil.",
        details: "Excellent condition, professional name/number printing."
    },
    {
        id: 9,
        title: "Juventus 1996 Home",
        era: "90s",
        team: "club",
        condition: "worn",
        price: 85.00,
        size: "S",
        image: "assets/images/JU96.jpeg",
        description: "Home kit from the Champions League-winning season. Worn by Del Piero and Vialli.",
        details: "Good condition for age, some cracking on sponsor."
    },
    {
        id: 10,
        title: "Brazil 1997 Away",
        era: "90s",
        team: "national",
        condition: "mint",
        price: 110.00,
        size: "L",
        image: "assets/images/BR97.webp",
        description: "Iconic blue away shirt worn during the Copa América campaign.",
        details: "Mint condition, NWT. Oversized fit."
    },
    {
        id: 11,
        title: "Barcelona 2003 Third",
        era: "2000s",
        team: "club",
        condition: "worn",
        price: 79.99,
        size: "M",
        image: "assets/images/BC03.jpg",
        description: "Striking gold third kit. Last season before the major sponsor era.",
        details: "Worn condition, some pulls/bubs. Priced for quick sale."
    },
    {
        id: 12,
        title: "Inter Milan 1996 Away",
        era: "90s",
        team: "club",
        condition: "excellent",
        price: 95.00,
        size: "XL",
        image: "assets/images/IM96.jpeg",
        description: "Away shirt worn during their UEFA Cup final success.",
        details: "Excellent condition, vibrant colours. Rare white version."
    },
    { id: 13, title: "Netherlands 1988 Home", era: "80s", team: "national", condition: "excellent", price: 180.00, size: "M", image: "assets/images/placeholder.webp", description: "Van Basten's Euros 88 winning kit.", details: "Iconic design. Great condition." },
    { id: 14, title: "Napoli 1987 Home", era: "80s", team: "club", condition: "worn", price: 210.00, size: "L", image: "assets/images/placeholder.webp", description: "Maradona's Scudetto winning shirt.", details: "Rare model, priced for condition." },
    { id: 15, title: "England 1990 Third", era: "90s", team: "national", condition: "mint", price: 120.00, size: "S", image: "assets/images/placeholder.webp", description: "Gazza's Italia '90 shirt.", details: "Mint condition, NWT." },
    { id: 16, title: "Dortmund 1997 UCL Final", era: "90s", team: "club", condition: "excellent", price: 135.00, size: "XL", image: "assets/images/placeholder.webp", description: "Worn in their Champions League final win.", details: "Excellent condition, player spec." },
    { id: 17, title: "Argentina 2006 Away", era: "2000s", team: "national", condition: "excellent", price: 115.00, size: "L", image: "assets/images/placeholder.webp", description: "Messi's first World Cup kit.", details: "Excellent condition, great colors." },
    { id: 18, title: "Chelsea 2000 Home", era: "2000s", team: "club", condition: "worn", price: 90.00, size: "M", image: "assets/images/placeholder.webp", description: "Classic Umbro era home shirt.", details: "Worn condition, good display piece." },
    { id: 19, title: "USA 1994 Denim", era: "90s", team: "national", condition: "mint", price: 155.00, size: "XL", image: "assets/images/placeholder.webp", description: "One of the most unique and recognizable kits ever.", details: "Mint condition, NWT." },
    { id: 20, title: "Ajax 1995 Home", era: "90s", team: "club", condition: "excellent", price: 140.00, size: "S", image: "assets/images/placeholder.webp", description: "Champions League winner's home kit.", details: "Excellent vintage condition." },
    { id: 21, title: "Italy 1982 Home", era: "80s", team: "national", condition: "excellent", price: 190.00, size: "M", image: "assets/images/placeholder.webp", description: "World Cup winner's shirt.", details: "Classic collared design." },
    { id: 22, title: "Celtic 1985 Home", era: "80s", team: "club", condition: "worn", price: 85.00, size: "L", image: "assets/images/placeholder.webp", description: "Vintage hoops design.", details: "Good worn condition." },
    { id: 23, title: "Spain 2008 Home", era: "2000s", team: "national", condition: "mint", price: 100.00, size: "XL", image: "assets/images/placeholder.webp", description: "Euros winning kit.", details: "Mint, NWT." },
    { id: 24, title: "Bayern Munich 2001 Home", era: "2000s", team: "club", condition: "excellent", price: 110.00, size: "S", image: "assets/images/placeholder.webp", description: "Champions League winner home kit.", details: "Excellent overall condition." },
    { id: 25, title: "USSR 1986 Home", era: "80s", team: "national", condition: "worn", price: 105.00, size: "M", image: "assets/images/placeholder.webp", description: "Classic retro design.", details: "Worn, minor flaws." },
    { id: 26, title: "Man City 1999 Home", era: "90s", team: "club", condition: "mint", price: 130.00, size: "L", image: "assets/images/placeholder.webp", description: "Playoff final kit.", details: "Rare mint condition." },
    { id: 27, title: "Nigeria 1998 Home", era: "90s", team: "national", condition: "excellent", price: 145.00, size: "XL", image: "assets/images/placeholder.webp", description: "Iconic World Cup design.", details: "Vibrant colors, excellent condition." },
    { id: 28, title: "Parma 1999 Home", era: "90s", team: "club", condition: "worn", price: 90.00, size: "S", image: "assets/images/placeholder.webp", description: "Classic black cross design.", details: "Good worn condition." },
    { id: 29, title: "Cameroon 2002 Home", era: "2000s", team: "national", condition: "mint", price: 125.00, size: "M", image: "assets/images/placeholder.webp", description: "Sleeveless controversial kit.", details: "Mint, NWT." },
    { id: 30, title: "Valencia 2000 Home", era: "2000s", team: "club", condition: "excellent", price: 95.00, size: "L", image: "assets/images/placeholder.webp", description: "Champions League runner-up kit.", details: "Excellent condition." },
    { id: 31, title: "Portugal 2004 Home", era: "2000s", team: "national", condition: "worn", price: 75.00, size: "XL", image: "assets/images/placeholder.webp", description: "Euros finalist kit.", details: "Worn, good display piece." },
    { id: 32, title: "Porto 1987 Home", era: "80s", team: "club", condition: "excellent", price: 110.00, size: "S", image: "assets/images/placeholder.webp", description: "European Cup winner's shirt.", details: "Excellent vintage condition." },
    { id: 33, title: "Mexico 1998 Away", era: "90s", team: "national", condition: "mint", price: 140.00, size: "M", image: "assets/images/placeholder.webp", description: "Striking green away shirt.", details: "Mint, NWT." },
    { id: 34, title: "LA Galaxy 1996 Home", era: "90s", team: "club", condition: "worn", price: 80.00, size: "L", image: "assets/images/placeholder.webp", description: "Early MLS kit.", details: "Good worn condition." },
    { id: 35, title: "Japan 1998 Home", era: "90s", team: "national", condition: "excellent", price: 115.00, size: "XL", image: "assets/images/placeholder.webp", description: "First World Cup appearance kit.", details: "Excellent overall." },
    { id: 36, title: "Newcastle 1996 Away", era: "90s", team: "club", condition: "mint", price: 130.00, size: "S", image: "assets/images/placeholder.webp", description: "Shearer era away kit.", details: "Mint condition." },
    { id: 37, title: "USA 2000 Home", era: "2000s", team: "national", condition: "excellent", price: 95.00, size: "M", image: "assets/images/placeholder.webp", description: "Classic Nike design.", details: "Excellent condition." },
    { id: 38, title: "West Ham 1980 Home", era: "80s", team: "club", condition: "worn", price: 150.00, size: "L", image: "assets/images/placeholder.webp", description: "FA Cup winner's shirt.", details: "Rare model, worn condition." },
    { id: 39, "title": "Holland 2000 Home", era: "2000s", team: "national", condition: "mint", price: 110.00, size: "XL", image: "assets/images/placeholder.webp", description: "Euro 2000 kit.", details: "Mint condition, NWT." },
    { id: 40, title: "Liverpool 2005 Final", era: "2000s", team: "club", condition: "excellent", price: 165.00, size: "S", image: "assets/images/placeholder.webp", description: "Istanbul Champions League winner.", details: "Excellent condition, great memorabilia." },
    { id: 41, title: "Peru 1982 Home", era: "80s", team: "national", condition: "excellent", price: 170.00, size: "M", image: "assets/images/placeholder.webp", description: "Classic sash design.", details: "Excellent vintage condition." },
    { id: 42, title: "Sampdoria 1991 Home", era: "90s", team: "club", condition: "worn", price: 100.00, size: "L", image: "assets/images/placeholder.webp", description: "Scudetto winning kit.", details: "Worn, some minor defects." },
    { id: 43, title: "Australia 2006 Away", era: "2000s", team: "national", condition: "mint", price: 90.00, size: "XL", image: "assets/images/placeholder.webp", description: "World Cup debut kit.", details: "Mint, NWT." },
    { id: 44, title: "Boca Juniors 1981 Home", era: "80s", team: "club", condition: "excellent", price: 250.00, size: "S", image: "assets/images/placeholder.webp", description: "Maradona Boca kit.", details: "Rare collectible." },
    { id: 45, title: "Russia 1994 Home", era: "90s", team: "national", condition: "worn", price: 70.00, size: "M", image: "assets/images/placeholder.webp", description: "Debut World Cup kit.", details: "Worn, very affordable." },
    { id: 46, title: "Fenerbahce 1996 Home", era: "90s", team: "club", condition: "excellent", price: 88.00, size: "L", image: "assets/images/placeholder.webp", description: "Classic striped design.", details: "Excellent condition." },
    { id: 47, title: "Uruguay 2002 Home", era: "2000s", team: "national", condition: "mint", price: 115.00, size: "XL", image: "assets/images/placeholder.webp", description: "World Cup kit.", details: "Mint, NWT." },
    { id: 48, title: "Marseille 1993 Home", era: "90s", team: "club", condition: "excellent", price: 185.00, size: "S", image: "assets/images/placeholder.webp", description: "Champions League winner's shirt.", details: "Rare high-quality kit." }
];

let filteredProducts = products;
let currentPage = 1;
const productsPerPage = 12;

const productGrid = document.getElementById('productGrid');
const paginationControls = document.querySelector('.pagination');
const filterCheckboxes = document.querySelectorAll('.sidebar-filters input[type="checkbox"]');
const applyFiltersButton = document.querySelector('.apply-filters-btn');
const sortBarText = document.querySelector('.sort-bar p');

const quickViewModal = document.getElementById('quickViewModal');
const quickViewImage = document.getElementById('quickViewImage');
const quickViewTitle = document.getElementById('quickViewTitle');
const quickViewPrice = document.getElementById('quickViewPrice');
const quickViewDescription = document.getElementById('quickViewDescription');
const quickViewSize = document.getElementById('quickViewSize');
const quickViewCondition = document.getElementById('quickViewCondition');
const modalCloseButton = document.querySelector('.close-btn');
const viewFullDetailsLink = document.querySelector('.view-full-details');

function renderProducts(list) {
    productGrid.innerHTML = '';

    const startIndex = (currentPage - 1) * productsPerPage;
    const endIndex = startIndex + productsPerPage;
    const currentProducts = list.slice(startIndex, endIndex);

    currentProducts.forEach(product => {
        const cardHTML = `
            <a href="product-detail.html?id=${product.id}" class="kit-card" data-product-id="${product.id}" 
               data-era="${product.era}" data-team="${product.team}" data-condition="${product.condition}">
                <div class="card-image-wrapper">
                    <img src="${product.image}" alt="${product.title}">
                    <span class="quick-view-icon" aria-label="Quick View" data-product-id="${product.id}">&#x1F50D;</span>
                </div>
                <h3>${product.title}</h3>
                <p>Size: ${product.size} | Condition: ${product.condition.charAt(0).toUpperCase() + product.condition.slice(1)}</p>
                <span class="price">€${product.price.toFixed(2)}</span>
            </a>
        `;
        productGrid.insertAdjacentHTML('beforeend', cardHTML);
    });

    document.querySelectorAll('.quick-view-icon').forEach(icon => {
        icon.addEventListener('click', handleQuickView);
    });
}

function renderPagination(totalItems) {
    const totalPages = Math.ceil(totalItems / productsPerPage);
    paginationControls.innerHTML = '';

    const prevClass = currentPage === 1 ? 'disabled' : '';
    paginationControls.insertAdjacentHTML('beforeend', `<a href="#" class="page-link prev-page ${prevClass}">&laquo;</a>`);

    for (let i = 1; i <= totalPages; i++) {
        const activeClass = i === currentPage ? 'active' : '';
        paginationControls.insertAdjacentHTML('beforeend', `<a href="#" class="page-link page-number ${activeClass}" data-page="${i}">${i}</a>`);
    }

    const nextClass = currentPage === totalPages ? 'disabled' : '';
    paginationControls.insertAdjacentHTML('beforeend', `<a href="#" class="page-link next-page ${nextClass}">&raquo;</a>`);

    const start = (currentPage - 1) * productsPerPage + 1;
    const end = Math.min(currentPage * productsPerPage, totalItems);
    sortBarText.textContent = `Showing ${start}-${end} of ${totalItems} items`;
}

function handleFilters() {
    const selectedFilters = {};

    filterCheckboxes.forEach(checkbox => {
        if (checkbox.checked) {
            const filterName = checkbox.name;
            const filterValue = checkbox.value;

            if (!selectedFilters[filterName]) {
                selectedFilters[filterName] = [];
            }
            selectedFilters[filterName].push(filterValue);
        }
    });

    filteredProducts = products.filter(product => {
        let matchesAllFilters = true;

        for (const filterName in selectedFilters) {
            if (selectedFilters[filterName].length > 0) {
                if (!selectedFilters[filterName].includes(product[filterName])) {
                    matchesAllFilters = false;
                    break;
                }
            }
        }
        return matchesAllFilters;
    });

    currentPage = 1;
    renderProducts(filteredProducts);
    renderPagination(filteredProducts.length);
}

function handlePagination(event) {
    event.preventDefault();
    const target = event.target;

    if (target.classList.contains('page-number')) {
        currentPage = parseInt(target.dataset.page);
    } else if (target.classList.contains('prev-page') && currentPage > 1) {
        currentPage--;
    } else if (target.classList.contains('next-page') && currentPage < Math.ceil(filteredProducts.length / productsPerPage)) {
        currentPage++;
    } else {
        return;
    }
    renderProducts(filteredProducts);
    renderPagination(filteredProducts.length);
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function handleQuickView(event) {
    event.preventDefault();
    event.stopPropagation();

    const productId = parseInt(event.target.dataset.productId);
    const product = products.find(p => p.id === productId);

    if (product) {

        quickViewImage.src = product.image;
        quickViewTitle.textContent = product.title;
        quickViewPrice.textContent = `€${product.price.toFixed(2)}`;
        quickViewDescription.innerHTML = `**Historical Context:** ${product.description}<br><br>**Details:** ${product.details}`;
        quickViewSize.textContent = product.size;
        quickViewCondition.textContent = product.condition.charAt(0).toUpperCase() + product.condition.slice(1);
        viewFullDetailsLink.href = `product-detail.html?id=${product.id}`;

        quickViewModal.style.display = 'flex';
    }
}

function closeQuickView() {
    quickViewModal.style.display = 'none';
}

renderProducts(products);
renderPagination(products.length);

applyFiltersButton.addEventListener('click', handleFilters);
paginationControls.addEventListener('click', handlePagination);
modalCloseButton.addEventListener('click', closeQuickView);

quickViewModal.addEventListener('click', (event) => {
    if (event.target === quickViewModal) {
        closeQuickView();
    }
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && quickViewModal.style.display === 'flex') {
        closeQuickView();
    }
});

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

    loadComponent('includes/header.html', 'header-placeholder');

    loadComponent('includes/footer.html', 'footer-placeholder');
}

document.addEventListener('DOMContentLoaded', initializeGlobalComponents);