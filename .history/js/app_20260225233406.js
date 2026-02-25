/*
File: js/app.js
Purpose: Main application controller
Handles:
- Load products (from localStorage or default data.js)
- Render products
- Modal open/close
- Cart count update
- Wishlist count update
- Drawer toggle
*/


/* ================= LOAD PRODUCTS ================= */

function loadProducts() {

    const storedProducts = localStorage.getItem("products");

    if (storedProducts) {
        return JSON.parse(storedProducts);
    }

    return products; // fallback to default data.js

}


/* ================= GLOBAL VARIABLES ================= */

const productGrid = document.getElementById("productGrid");

let currentProducts = loadProducts();


/* ================= INITIAL LOAD ================= */

window.onload = function () {

    renderProducts(currentProducts);

    updateCartCount();

    updateWishlistCount();

};


/* ================= RENDER PRODUCTS ================= */

function renderProducts(productArray) {

    if (!productGrid) return;

    productGrid.innerHTML = "";


    if (productArray.length === 0) {

        productGrid.innerHTML = "<p>No products found.</p>";

        return;

    }


    productArray.forEach(product => {

        const card = document.createElement("div");

        card.className = "product-card";


        card.innerHTML = `

            <img src="${product.image}" alt="${product.name}">

            <h3 class="product-name">${product.name}</h3>

            <p class="product-price">₹${product.price}</p>

            <p>Rating: ${product.rating} ⭐</p>


            <div class="card-buttons">

                <button onclick="addToCart(${product.id})">
                    Add to Cart
                </button>


                <button onclick="toggleWishlist(${product.id})">
                    ❤
                </button>


                <button onclick="openModal(${product.id})">
                    View
                </button>

            </div>

        `;

        productGrid.appendChild(card);

    });

}


/* ================= MODAL ================= */

function openModal(productId) {

    const modal = document.getElementById("productModal");

    const modalBody = document.getElementById("modalBody");

    const productList = loadProducts();

    const product = productList.find(p => p.id === productId);

    if (!product) return;


    modalBody.innerHTML = `

        <h2>${product.name}</h2>

        <img src="${product.image}" style="width:100%; height:200px; object-fit:contain;">

        <p>${product.description}</p>

        <p><strong>Price:</strong> ₹${product.price}</p>

        <p><strong>Rating:</strong> ${product.rating} ⭐</p>

    `;

    modal.style.display = "block";

}


/* ================= CLOSE MODAL ================= */

const closeModalBtn = document.getElementById("closeModal");

if (closeModalBtn) {

    closeModalBtn.onclick = function () {

        document.getElementById("productModal").style.display = "none";

    };

}


/* ================= UPDATE CART COUNT ================= */

function updateCartCount() {

    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    const cartCount = document.getElementById("cartCount");

    if (cartCount) {

        cartCount.innerText = cart.length;

    }

}


/* ================= UPDATE WISHLIST COUNT ================= */

function updateWishlistCount() {

    const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

    const wishlistCount = document.getElementById("wishlistCount");

    if (wishlistCount) {

        wishlistCount.innerText = wishlist.length;

    }

}


/* ================= CART DRAWER TOGGLE ================= */

const cartBtn = document.getElementById("cartBtn");

const cartDrawer = document.getElementById("cartDrawer");


if (cartBtn && cartDrawer) {

    cartBtn.onclick = function () {

        cartDrawer.classList.toggle("open");

        renderCart();

    };

}


/* ================= WISHLIST DRAWER TOGGLE ================= */

const wishlistBtn = document.getElementById("wishlistBtn");

const wishlistDrawer = document.getElementById("wishlistDrawer");


if (wishlistBtn && wishlistDrawer) {

    wishlistBtn.onclick = function () {

        wishlistDrawer.classList.toggle("open");

        renderWishlist();

    };

}


/* ================= REFRESH PRODUCTS AFTER ADMIN UPDATE ================= */

function refreshProducts() {

    currentProducts = loadProducts();

    renderProducts(currentProducts);

}


/* ================= EXPORT FOR OTHER FILES ================= */

// allows filters.js to use updated product list

function getCurrentProducts() {

    return loadProducts();

}