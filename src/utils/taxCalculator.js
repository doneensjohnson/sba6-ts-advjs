import { Product } from "../models/Product.js";
// calculateTax()
export function calculateTax(product) {
    // return product.getPriceWithTax();
    // }
    let taxRate = 4.75;
    if (product.category === "groceries") {
        taxRate = 3;
    }
    return product.price * (taxRate / 100);
}
//# sourceMappingURL=taxCalculator.js.map