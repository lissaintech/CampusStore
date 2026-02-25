/*
File: js/wishlist.js
Purpose: Handles wishlist operations
Features:
- Add/remove wishlist
- Render wishlist drawer
- Move item to cart
- Store wishlist in localStorage
*/


/* ================= GET WISHLIST ================= */

function getWishlist() {

    return JSON.parse(localStorage.getItem("wishlist")) || [];

}


/* ================= SAVE WISHLIST ================= */

function saveWishlist(wishlist) {

    localStorage.setItem("wishlist", JSON.stringify(wishlist));

}


/* ================= TOGGLE WISHLIST ================= */

function toggleWishlist(productId) {

    let wishlist = getWishlist();


    const exists = wishlist.includes(productId);


    if (exists) {

        wishlist = wishlist.filter(id => id !== productId);

        showToast("Removed from wishlist");

    }

    else {

        wishlist.push(productId);

        showToast("Added to wishlist");

    }


    saveWishlist(wishlist);


    updateWishlistCount();


    renderWishlist();

}


/* ================= REMOVE ================= */

function removeFromWishlist(productId) {

    let wishlist = getWishlist();


    wishlist = wishlist.filter(id => id !== productId);


    saveWishlist(wishlist);


    updateWishlistCount();


    renderWishlist();

}


/* ================= MOVE TO CART ================= */

function moveToCart(productId) {

    addToCart(productId);


    removeFromWishlist(productId);

}


/* ================= RENDER WISHLIST ================= */

function renderWishlist() {

    const wishlistDiv = document.getElementById("wishlistItems");


    if (!wishlistDiv) return;


    const wishlist = getWishlist();


    wishlistDiv.innerHTML = "";


    wishlist.forEach(productId => {

        const product = products.find(p => p.id === productId);


        const div = document.createElement("div");


        div.innerHTML = `

            <p>${product.name}</p>

            <p>₹${product.price}</p>


            <button onclick="moveToCart(${product.id})">
                Move to Cart
            </button>


            <button onclick="removeFromWishlist(${product.id})">
                Remove
            </button>


            <hr>

        `;


        wishlistDiv.appendChild(div);

    });

}


/* ================= INITIAL RENDER ================= */

renderWishlist();
