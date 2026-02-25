/*
File: js/ui.js
Purpose: Handles UI utilities
Features:
- Toast notifications
- Modal helpers
- Utility functions used across app
*/


/* ================= TOAST SYSTEM ================= */

function showToast(message) {

    const container = document.getElementById("toastContainer");


    if (!container) return;


    const toast = document.createElement("div");


    toast.className = "toast";


    toast.innerText = message;


    container.appendChild(toast);


    setTimeout(() => {

        toast.remove();

    }, 3000);

}


/* ================= CLOSE MODAL WHEN CLICK OUTSIDE ================= */

window.onclick = function (event) {

    const modal = document.getElementById("productModal");


    if (event.target === modal) {

        modal.style.display = "none";

    }

};


/* ================= FORMAT PRICE ================= */

function formatPrice(price) {

    return "₹" + price.toFixed(2);

}


/* ================= GET PRODUCT BY ID ================= */

function getProductById(id) {

    return products.find(product => product.id === id);

}
