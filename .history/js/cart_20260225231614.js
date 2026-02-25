/*
File: js/cart.js
Purpose: Handles all cart operations
Features:
- Add to cart
- Remove from cart
- Render cart
- Calculate subtotal, tax, total
- Store cart in localStorage
*/


/* ================= GET CART ================= */

function getCart() {

    return JSON.parse(localStorage.getItem("cart")) || [];

}


/* ================= SAVE CART ================= */

function saveCart(cart) {

    localStorage.setItem("cart", JSON.stringify(cart));

}


/* ================= ADD TO CART ================= */

function addToCart(productId) {

    let cart = getCart();


    const exists = cart.find(item => item.id === productId);


    if (exists) {

        exists.quantity += 1;

    }

    else {

        cart.push({

            id: productId,

            quantity: 1

        });

    }


    saveCart(cart);


    updateCartCount();


    renderCart();


    showToast("Added to cart");

}


/* ================= REMOVE FROM CART ================= */

function removeFromCart(productId) {

    let cart = getCart();


    cart = cart.filter(item => item.id !== productId);


    saveCart(cart);


    updateCartCount();


    renderCart();

}


/* ================= CHANGE QUANTITY ================= */

function changeQuantity(productId, change) {

    let cart = getCart();


    const item = cart.find(i => i.id === productId);


    if (!item) return;


    item.quantity += change;


    if (item.quantity <= 0) {

        removeFromCart(productId);

        return;

    }


    saveCart(cart);


    renderCart();

}


/* ================= RENDER CART ================= */

function renderCart() {

    const cartItemsDiv = document.getElementById("cartItems");


    if (!cartItemsDiv) return;


    const cart = getCart();


    cartItemsDiv.innerHTML = "";


    let subtotal = 0;


    cart.forEach(item => {

        const product = products.find(p => p.id === item.id);


        const itemTotal = product.price * item.quantity;


        subtotal += itemTotal;


        const div = document.createElement("div");


        div.innerHTML = `

            <p>${product.name}</p>

            <p>₹${product.price}</p>


            <button onclick="changeQuantity(${product.id}, -1)">-</button>


            ${item.quantity}


            <button onclick="changeQuantity(${product.id}, 1)">+</button>


            <button onclick="removeFromCart(${product.id})">Remove</button>


            <hr>

        `;


        cartItemsDiv.appendChild(div);

    });


    const tax = subtotal * 0.08;


    const total = subtotal + tax;


    document.getElementById("cartSubtotal").innerText = subtotal.toFixed(2);

    document.getElementById("cartTax").innerText = tax.toFixed(2);

    document.getElementById("cartTotal").innerText = total.toFixed(2);

}


/* ================= INITIAL CART RENDER ================= */

renderCart();
