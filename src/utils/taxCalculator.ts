import { Product } from "../models/Product.js";

// calculateTax()

export function calculateTax(product: Product): number {
  // return product.getPriceWithTax();
  // }

  let taxRate = .0475;
  if (product.category === "groceries") {
    taxRate = .03;
  }
//   return product.price * (taxRate / 100);
return product.price * taxRate;
}
