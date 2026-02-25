/*
File: js/data.js
Purpose: Contains all product data for CampusStore
This acts as a frontend database
All products will be rendered dynamically from this array
*/

const products = [

    {
        id: 1,
        name: "Wireless Headphones",
        category: "Electronics",
        price: 1999,
        rating: 4.5,
        image: "assets/images/headphones.png",
        description: "High quality wireless headphones with noise cancellation"
    },

    {
        id: 2,
        name: "Gaming Mouse",
        category: "Electronics",
        price: 799,
        rating: 4.2,
        image: "assets/images/mouse.png",
        description: "Ergonomic gaming mouse with RGB lighting"
    },

    {
        id: 3,
        name: "Mechanical Keyboard",
        category: "Electronics",
        price: 2499,
        rating: 4.7,
        image: "assets/images/keyboard.png",
        description: "Mechanical keyboard with blue switches"
    },

    {
        id: 4,
        name: "Campus Hoodie",
        category: "Clothing",
        price: 1299,
        rating: 4.3,
        image: "assets/images/hoodie.png",
        description: "Comfortable cotton hoodie"
    },

    {
        id: 5,
        name: "Denim Jacket",
        category: "Clothing",
        price: 1799,
        rating: 4.6,
        image: "assets/images/jacket.png",
        description: "Stylish denim jacket"
    },

    {
        id: 6,
        name: "Basic T-Shirt",
        category: "Clothing",
        price: 499,
        rating: 4.1,
        image: "assets/images/tshirt.png",
        description: "Soft cotton t-shirt"
    },

    {
        id: 7,
        name: "Data Structures Book",
        category: "Books",
        price: 699,
        rating: 4.8,
        image: "assets/images/book1.png",
        description: "Complete guide to data structures"
    },

    {
        id: 8,
        name: "Java Programming Book",
        category: "Books",
        price: 899,
        rating: 4.5,
        image: "assets/images/book2.png",
        description: "Learn Java from beginner to advanced"
    },

    {
        id: 9,
        name: "Notebook Set",
        category: "Books",
        price: 299,
        rating: 4.0,
        image: "assets/images/notebook.png",
        description: "Pack of 5 notebooks"
    },

    {
        id: 10,
        name: "Backpack",
        category: "Accessories",
        price: 1499,
        rating: 4.4,
        image: "assets/images/backpack.png",
        description: "Durable laptop backpack"
    },

    {
        id: 11,
        name: "Wrist Watch",
        category: "Accessories",
        price: 2199,
        rating: 4.6,
        image: "assets/images/watch.png",
        description: "Elegant analog watch"
    },

    {
        id: 12,
        name: "Sunglasses",
        category: "Accessories",
        price: 999,
        rating: 4.2,
        image: "assets/images/sunglasses.png",
        description: "UV protected stylish sunglasses"
    }

];


/*
Future improvement:
Instead of static array, this data can come from:

- PHP backend
- MySQL database
- API

*/
