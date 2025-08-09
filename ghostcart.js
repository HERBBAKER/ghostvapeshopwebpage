// ghostcart.js

let cart = [];

// Load cart from localStorage
function loadCart() {
    const saved = localStorage.getItem('ghostCart');
    cart = saved ? JSON.parse(saved) : [];
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('ghostCart', JSON.stringify(cart));
}

// Add product to cart
function addToCart(product) {
    const existing = cart.find(item => item.name === product.name);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ ...product, qty: 1 });
    }
    saveCart();
    renderCart();
}

// Remove product from cart
function removeFromCart(name) {
    cart = cart.filter(item => item.name !== name);
    saveCart();
    renderCart();
}

// Render floating cart
function renderCart() {
    const cartEl = document.getElementById('floating-cart');
    if (!cartEl) return;
    loadCart(); // Ensure cart is always up-to-date with localStorage
    if (cart.length === 0) {
        cartEl.innerHTML = `<div class="cart-header">Cart is empty</div>`;
        return;
    }
    let html = `<div class='cart-header'>Your Cart <span id='close-cart' style='float:right;cursor:pointer;'>&times;</span></div><ul class='cart-list'>`;
    let total = 0;
    cart.forEach(item => {
        html += `<li><span>${item.name}</span> x${item.qty} <span style='float:right;'>R${(item.price * item.qty).toFixed(2)}</span> <button class='remove-btn' data-name='${item.name}' title='Remove'>&times;</button></li>`;
        total += item.price * item.qty;
    });
    html += `</ul><div class='cart-total'>Total: R${total.toFixed(2)}</div><button class='checkout-btn'>Checkout</button>`;
    cartEl.innerHTML = html;
    // Remove item
    cartEl.querySelectorAll('.remove-btn').forEach(btn => {
        btn.onclick = e => removeFromCart(btn.getAttribute('data-name'));
    });
    // Close cart
    document.getElementById('close-cart').onclick = () => cartEl.style.display = 'none';
    // Checkout (redirect to checkout page)
    cartEl.querySelector('.checkout-btn').onclick = () => window.location.href = 'checkout.html';
}

// Show cart when floating button is clicked
function showCart() {
    const cartEl = document.getElementById('floating-cart');
    if (cartEl) {
        cartEl.style.display = 'block';
        renderCart();
    }
}

// Attach event listeners to product buttons (call this after DOMContentLoaded)
function setupCartButtons() {
    document.querySelectorAll('.card-btn').forEach(btn => {
        btn.onclick = function() {
            const card = btn.closest('.product-card');
            if (!card) return;
            const name = card.querySelector('h3').innerText;
            const price = parseFloat(card.querySelector('.price').innerText.replace('R',''));
            addToCart({ name, price });
            showCart();
        };
    });
}

// Initialize cart on page load
window.addEventListener('DOMContentLoaded', () => {
    loadCart();
    setupCartButtons();
    renderCart();
});
