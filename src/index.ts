import {fetchProducts} from "./services/apiService.js";

async function fetchProducts() {
  try {
    console.log("Welcome to the Product Shop!");

    const order = await productShop();

    console.log("Order Confirmed: ", order);

    console.log("Enjoy your products!");
  } catch (error) {
    console.error("Order Failed!: ", error);
  } finally {
    console.log("Thank you for visiting the Product Shop!");
  }
}

// Order - Call the function!
productShop();
