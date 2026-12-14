import { ServerConnectionFailure } from "../utils/errorHandler.js";
import { Product } from "../models/Product.js";
export async function fetchProducts() {
    try {
        const response = await fetch("https://dummyjson.com/products");
        if (!response.ok) {
            throw new Error(`Failed to fetch products: ${response.status}`);
        }
        const data = await response.json();
        const products = [];
        for (const item of data.products) {
            const product = new Product(item.id, item.title, item.category, item.price, item.discountPercentage, 0);
            products.push(product);
        }
        return products;
        // return data.products;
        // console.log("Welcome to the Product Shop!")
        // const order = await fetchProducts()
        // console.log("Order Confirmed: ", order)
        // console.log("Enjoy your products!")
    }
    catch (error) {
        throw new ServerConnectionFailure("You cannot connect to the server at this time.");
        console.error("There is a server connection error.", error);
    }
    // finally {
    //     console.log("Thank you for visiting the Product Shop!")
    // }
}
// console.log("server connection failure");
//# sourceMappingURL=apiService.js.map