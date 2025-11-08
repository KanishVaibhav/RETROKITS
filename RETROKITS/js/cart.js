document.addEventListener('DOMContentLoaded', () => {

    function parsePrice(priceString) {
        return parseFloat(priceString.replace('€', '').trim());
    }

    function formatCurrency(number) {
        return `€${number.toFixed(2)}`;
    }
    function updateCartTotal() {
        const cartItems = document.querySelectorAll('.cart-item');
        let subtotal = 0;
        const shippingCost = 15.00;

        cartItems.forEach(item => {
            const qtyInput = item.querySelector('.item-qty');
            const priceElement = item.querySelector('.item-price');

            if (qtyInput && priceElement) {
                const qty = parseInt(qtyInput.value);
                const unitPrice = parsePrice(priceElement.textContent);

                if (!isNaN(qty) && !isNaN(unitPrice)) {

                    subtotal += qty * unitPrice;
                }
            }
        });

        const total = subtotal + shippingCost;

        document.querySelector('.summary-details p:nth-child(1) span:last-child').textContent = formatCurrency(subtotal);
        document.querySelector('.summary-total h3:last-child').textContent = formatCurrency(total);

        document.querySelector('.section-title-alt').textContent = `YOUR SELECTIONS (${cartItems.length} ITEMS)`;
    }

    document.querySelectorAll('.item-qty').forEach(input => {
        input.addEventListener('change', (event) => {
            let value = parseInt(event.target.value);
            if (isNaN(value) || value < 1) {
                event.target.value = 1;
            }
            updateCartTotal();
        });
    });
    document.querySelectorAll('.remove-btn').forEach(button => {
        button.addEventListener('click', (event) => {
            const itemToRemove = event.target.closest('.cart-item');
            if (itemToRemove) {
                itemToRemove.remove();
                updateCartTotal();
                alert('Item successfully removed from cart.');
            }
        });
    });
    document.querySelector('.checkout-btn').addEventListener('click', () => {
        alert('Proceeding to Checkout! (This is a demonstration. Cart data would now be submitted.)');
    });
    updateCartTotal();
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