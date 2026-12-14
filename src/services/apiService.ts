export async function fetchProducts() {
    try{
        const response = await fetch("https://dummyjson.com/products");

    const data = await response.json();

    return data.products;

        // console.log("Welcome to the Product Shop!")

        // const order = await fetchProducts()

        // console.log("Order Confirmed: ", order)

        // console.log("Enjoy your products!")
    } catch (error) {
        console.error("There is an issue finding your product", error)
    } 
    // finally {
    //     console.log("Thank you for visiting the Product Shop!")
    // }
}

    console.log("Checking if product is available...");

