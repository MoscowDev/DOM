const PRODUCT_URL = "https://dummyjson.com/products";

// function getProduct(url) {
//     fetch(url)
//     .then((res) => res.json())
//     .then((data) => {
//         console.log(data)
//     })
//     .catch((err) => {console.log(err)})
    
// }


// Async and await
const allProducts = document.querySelector(".products");
const getProduct = async (url) => {
    try {
        const response = await fetch(url);
        const data = await response.json();
        console.log(data);
        displayProduct(data.products)
    } catch (error) {
        console.log("error fetching product", error)
    }
}

getProduct(PRODUCT_URL)



function  displayProduct(products) {
    console.log(products);
    products.forEach(product => {
        console.log(product);
        
    const {price, title, description, images} = product;
    const productContainer = document.createElement("div")
    productContainer.innerHTML = `
            <img src="${images[0]}" alt="">
            <p>${title}</p>
            <p>${description}</p>
            <p>Price: $${price}</p>
        `
        allProducts.appendChild(productContainer)

    });
}