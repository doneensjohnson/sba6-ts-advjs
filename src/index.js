import { fetchProducts } from "./services/apiService.js";
import { errorHandler } from "./utils/errorHandler.js";
async function productShop() {
    try {
        const products = await fetchProducts();
        // console.log("Products:", products);
        // console.log("Welcome to the Product Shop!");
        // const order = await productShop();
        // console.log("Order Confirmed: ", order);
        // console.log("Enjoy your products!");
        for (const product of products) {
            console.log("ID:", product.id);
            console.log("Title:", product.title);
            console.log("Category:", product.category);
            console.log("Price:", product.price);
            console.log("Discount:", product.discountPercentage);
            console.log("Tax:", product.taxPercentage);
        }
    }
    catch (error) {
        errorHandler(error);
        // console.error("Order Failed!: ", error);
        //   } finally {
        // console.log("Thank you for visiting the Product Shop!");
    }
}
// Order - Call the function!
productShop();
//# sourceMappingURL=index.js.map