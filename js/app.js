/*
Production-grade App Controller
No global pollution
Git-safe
Contributor-safe
*/

const App = (function () {

    let productsCache = [];

    const elements = {
        grid: document.getElementById("productGrid"),
        cartCount: document.getElementById("cartCount"),
        wishlistCount: document.getElementById("wishlistCount")
    };


    function loadProducts() {

        const stored = localStorage.getItem("products");

        productsCache = stored ? JSON.parse(stored) : products;

        return productsCache;

    }


    function renderProducts(list) {

        if (!elements.grid) return;

        elements.grid.innerHTML = "";

        list.forEach(product => {

            const card = document.createElement("div");

            card.className = "product-card";

            card.innerHTML = `
                <img src="${product.image}">
                <h3>${product.name}</h3>
                <p>₹${product.price}</p>
                <p>${product.rating} ⭐</p>

                <div class="card-buttons">

                    <button onclick="Cart.add(${product.id})">
                        Add to Cart
                    </button>

                    <button onclick="Wishlist.toggle(${product.id})">
                        ❤
                    </button>

                    <button onclick="App.openModal(${product.id})">
                        View
                    </button>

                </div>
            `;

            elements.grid.appendChild(card);

        });

    }


    function updateCounts() {

        const cart = JSON.parse(localStorage.getItem("cart")) || [];
        const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

        if (elements.cartCount)
            elements.cartCount.innerText = cart.length;

        if (elements.wishlistCount)
            elements.wishlistCount.innerText = wishlist.length;

    }


    function openModal(id) {

        const modal = document.getElementById("productModal");
        const body = document.getElementById("modalBody");

        const product = productsCache.find(p => p.id === id);

        body.innerHTML = `
            <h2>${product.name}</h2>
            <img src="${product.image}" style="width:100%">
            <p>${product.description}</p>
            <p>₹${product.price}</p>
        `;

        modal.style.display = "block";

    }


    function init() {

        loadProducts();
        renderProducts(productsCache);
        updateCounts();

    }


    return {
        init,
        openModal,
        reload: function () {
            init();
        }
    };

})();


window.onload = App.init;