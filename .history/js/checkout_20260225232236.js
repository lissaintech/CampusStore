/*
File: js/checkout.js
Purpose: Handles checkout logic
Features:
- Render order summary
- Calculate total
- Validate form
- Place order
*/


/* ================= GET CART ================= */

function getCart() {

    return JSON.parse(localStorage.getItem("cart")) || [];

}


/* ================= RENDER ORDER SUMMARY ================= */

function renderOrderSummary() {

    const summaryDiv = document.getElementById("orderSummary");


    const totalSpan = document.getElementById("orderTotal");


    const cart = getCart();


    let total = 0;


    summaryDiv.innerHTML = "";


    cart.forEach(item => {

        const product = products.find(p => p.id === item.id);


        const itemTotal = product.price * item.quantity;


        total += itemTotal;


        const div = document.createElement("div");


        div.innerHTML = `

            <p>

                ${product.name} x ${item.quantity}

                = ₹${itemTotal}

            </p>

        `;


        summaryDiv.appendChild(div);

    });


    const tax = total * 0.08;


    total += tax;


    totalSpan.innerText = total.toFixed(2);

}


/* ================= FORM VALIDATION ================= */

const form = document.getElementById("checkoutForm");


if (form) {

    form.addEventListener("submit", function (e) {

        e.preventDefault();


        const name = document.getElementById("name").value.trim();


        const email = document.getElementById("email").value.trim();


        const address = document.getElementById("address").value.trim();


        const card = document.getElementById("card").value.trim();


        if (!validateEmail(email)) {

            showToast("Invalid email");

            return;

        }


        if (card.length !== 16 || isNaN(card)) {

            showToast("Invalid card number");

            return;

        }


        showToast("Order placed successfully!");


        localStorage.removeItem("cart");


        setTimeout(() => {

            window.location.href = "index.html";

        }, 2000);


    });

}


/* ================= EMAIL VALIDATION ================= */

function validateEmail(email) {

    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    return regex.test(email);

}


/* ================= INITIAL LOAD ================= */

renderOrderSummary();
