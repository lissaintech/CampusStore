/*
File: js/app.js
Purpose: Main application logic
Handles:
- Rendering products
- Updating cart count
- Updating wishlist count
- Opening modal
*/


/* ================= GLOBAL VARIABLES ================= */

const productGrid = document.getElementById("productGrid");


/* ================= INITIAL LOAD ================= */

window.onload = function () {

    renderProducts(products);

    updateCartCount();

    updateWishlistCount();

};


/* ================= RENDER PRODUCTS ================= */

function renderProducts(productArray) {

    productGrid.innerHTML = "";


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


    const product = products.find(p => p.id === productId);


    modalBody.innerHTML = `

        <h2>${product.name}</h2>

        <img src="${product.image}" width="100%">

        <p>${product.description}</p>

        <p>Price: ₹${product.price}</p>

        <p>Rating: ${product.rating}</p>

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


/* ================= UPDATE COUNTS ================= */

function updateCartCount() {

    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    document.getElementById("cartCount").innerText = cart.length;

}


function updateWishlistCount() {

    const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

    document.getElementById("wishlistCount").innerText = wishlist.length;

}


/* ================= DRAWER TOGGLE ================= */

const cartBtn = document.getElementById("cartBtn");
const cartDrawer = document.getElementById("cartDrawer");

if (cartBtn) {

    cartBtn.onclick = function () {

        cartDrawer.classList.toggle("open");

    };

}


const wishlistBtn = document.getElementById("wishlistBtn");
const wishlistDrawer = document.getElementById("wishlistDrawer");

if (wishlistBtn) {

    wishlistBtn.onclick = function () {

        wishlistDrawer.classList.toggle("open");

    };

}
