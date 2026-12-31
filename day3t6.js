// Selecting HTML elements

let productContainer = document.getElementById("productContainer");

let loading = document.getElementById("loading");

let error = document.getElementById("error");


// API URL

let apiURL = "https://dummyjson.com/products";


// Fetch API

fetch(apiURL)

.then(response => {

    if (!response.ok) {
        throw new Error("Something went wrong!");
    }

    return response.json();

})

.then(data => {

    console.log(data);

    loading.innerText = "";

    // Access products array

    let products = data.products;

    // Display products

    products.forEach(product => {

        // Create card

        let card = document.createElement("div");

        card.classList.add("card");


        // Product Image

        let img = document.createElement("img");

        img.src = product.thumbnail;

        img.alt = product.title;


        // Product Name

        let name = document.createElement("h3");

        name.innerText = product.title;


        // Product Price

        let price = document.createElement("p");

        price.innerText = "Price: $" + product.price;

        price.classList.add("price");


        // Product Category

        let category = document.createElement("p");

        category.innerText = "Category: " + product.category;


        // Append elements

        card.appendChild(img);

        card.appendChild(name);

        card.appendChild(price);

        card.appendChild(category);


        // Append card to container

        productContainer.appendChild(card);

    });

})

.catch(err => {

    loading.innerText = "";

    error.innerText = "Error fetching products: " + err.message;

    console.log(err);

});