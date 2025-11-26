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
console.log(products);