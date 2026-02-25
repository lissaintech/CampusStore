/*
File: js/admin.js
Purpose: Handles admin product management
Features:
- Add product
- Delete product
- Store products in localStorage
- Render product list
*/


/* ================= LOAD PRODUCTS ================= */

function loadProducts() {

    const stored = localStorage.getItem("products");


    if (stored) {

        return JSON.parse(stored);

    }


    return products;

}


/* ================= SAVE PRODUCTS ================= */

function saveProducts(productList) {

    localStorage.setItem("products", JSON.stringify(productList));

}


/* ================= RENDER PRODUCTS ================= */

function renderAdminProducts() {

    const listDiv = document.getElementById("adminProductList");


    const productList = loadProducts();


    listDiv.innerHTML = "";


    productList.forEach(product => {

        const div = document.createElement("div");


        div.innerHTML = `

            <p>

                ${product.name} - ₹${product.price}


                <button onclick="deleteProduct(${product.id})">

                    Delete

                </button>


            </p>


            <hr>

        `;


        listDiv.appendChild(div);

    });

}


/* ================= ADD PRODUCT ================= */

const form = document.getElementById("productForm");


if (form) {

    form.addEventListener("submit", function (e) {

        e.preventDefault();


        const productList = loadProducts();


        const newProduct = {

            id: Date.now(),

            name: document.getElementById("pName").value,

            category: document.getElementById("pCategory").value,

            price: parseFloat(document.getElementById("pPrice").value),

            rating: parseFloat(document.getElementById("pRating").value),

            image: document.getElementById("pImage").value,

            description: document.getElementById("pDesc").value

        };


        productList.push(newProduct);


        saveProducts(productList);


        showToast("Product added");


        form.reset();


        renderAdminProducts();


    });

}


/* ================= DELETE PRODUCT ================= */

function deleteProduct(productId) {

    let productList = loadProducts();


    productList = productList.filter(p => p.id !== productId);


    saveProducts(productList);


    showToast("Product deleted");


    renderAdminProducts();

}


/* ================= INITIAL LOAD ================= */

renderAdminProducts();
