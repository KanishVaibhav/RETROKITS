document.addEventListener('DOMContentLoaded', () => {

    const mainImage = document.querySelector('.main-image-container .main-image');
    const thumbnails = document.querySelectorAll('.thumbnail-grid .thumbnail');

    thumbnails.forEach(thumb => {
        thumb.addEventListener('click', () => {

            mainImage.src = thumb.src;

            thumbnails.forEach(t => t.classList.remove('active-thumb'));
            thumb.classList.add('active-thumb');
        });
    });

    const accordionTitles = document.querySelectorAll('.accordion-title');

    accordionTitles.forEach(title => {
        title.addEventListener('click', () => {
            const item = title.closest('.accordion-item');

            item.classList.toggle('open');
        });
    });

    const purchaseForm = document.querySelector('.purchase-form');

    if (purchaseForm) {
        purchaseForm.addEventListener('submit', function (event) {

            event.preventDefault();

            const sizeSelect = document.getElementById('size-select');
            const selectedSizeText = sizeSelect.options[sizeSelect.selectedIndex].text;

            const productTitle = document.querySelector('.product-title').textContent;


            alert(`Success! '${productTitle}' in size ${selectedSizeText} has been added to your cart.`);
        });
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
    loadComponent('includes/header.html', 'main-header');

    loadComponent('includes/footer.html', 'footer');
}

document.addEventListener('DOMContentLoaded', initializeGlobalComponents);