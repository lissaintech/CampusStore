/*
File: js/filters.js
Purpose: Handles all filtering and sorting
Features:
- Search filter
- Category filter
- Price filter
- Sorting
*/


/* ================= GLOBAL STATE ================= */

let filteredProducts = [...products];

let selectedCategory = "all";


/* ================= SEARCH ================= */

const searchInput = document.getElementById("searchInput");

if (searchInput) {

    searchInput.addEventListener("input", function () {

        applyFilters();

    });

}


/* ================= CATEGORY FILTER ================= */

const categoryButtons = document.querySelectorAll(".filter-btn");

categoryButtons.forEach(button => {

    button.addEventListener("click", function () {

        categoryButtons.forEach(btn => btn.classList.remove("active"));


        this.classList.add("active");


        selectedCategory = this.dataset.category;


        applyFilters();

    });

});


/* ================= PRICE FILTER ================= */

const priceBtn = document.getElementById("applyPriceFilter");

if (priceBtn) {

    priceBtn.addEventListener("click", applyFilters);

}


/* ================= SORT ================= */

const sortSelect = document.getElementById("sortSelect");

if (sortSelect) {

    sortSelect.addEventListener("change", applyFilters);

}


/* ================= APPLY FILTERS ================= */

function applyFilters() {

    const searchValue = searchInput.value.toLowerCase();


    const minPrice = parseFloat(document.getElementById("minPrice").value) || 0;


    const maxPrice = parseFloat(document.getElementById("maxPrice").value) || Infinity;


    filteredProducts = products.filter(product => {

        const matchesSearch = product.name.toLowerCase().includes(searchValue);


        const matchesCategory =

            selectedCategory === "all" ||

            product.category === selectedCategory;


        const matchesPrice =

            product.price >= minPrice &&

            product.price <= maxPrice;


        return matchesSearch && matchesCategory && matchesPrice;


    });


    applySorting();

}


/* ================= SORT LOGIC ================= */

function applySorting() {

    const sortValue = sortSelect.value;


    if (sortValue === "priceLow") {

        filteredProducts.sort((a, b) => a.price - b.price);

    }


    else if (sortValue === "priceHigh") {

        filteredProducts.sort((a, b) => b.price - a.price);

    }


    else if (sortValue === "name") {

        filteredProducts.sort((a, b) => a.name.localeCompare(b.name));

    }


    else if (sortValue === "rating") {

        filteredProducts.sort((a, b) => b.rating - a.rating);

    }


    renderProducts(filteredProducts);

}
