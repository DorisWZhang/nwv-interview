async function fetchProducts() {
    try {
        const response = await fetch('http://localhost:3001/products/');
        const products = await response.json();
        return products;
    } catch (error) {
        console.error('Error fetching data:', error);
    }

}

const products = await fetchProducts();
// Your code to transform the products data and log the result goes here

const productsBySeller = {}

for (let i = 0; i < products.length; i++) {
    let product = products[i]
    let seller = product.seller

    if (seller in productsBySeller) {
        productsBySeller[seller].push(product)
    } else {
        productsBySeller[seller] = [product]
    }
}

console.log(productsBySeller)
//console.log(products);