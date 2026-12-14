export class Product {
  id: number;
  title: string;
  category: string;
  price: number;
  discountPercentage: number;
  taxPercentage: number;

  constructor(
    id: number,
    title: string,
    category: string,
    price: number,
    discountPercentage: number,
    taxPercentage: number,
  ) {
    this.id = id;
    this.title = title;
    this.category = category;
    this.price = price;
    this.discountPercentage = discountPercentage;
    this.taxPercentage = taxPercentage;
  }

  displayDetails(): string {
    return `${this.id} 
    is for ${this.title} 
    in ${this.category} 
    costs $${this.price} 
    and has a ${this.discountPercentage}% discount`;
  }

  getPriceWithDiscount(): number {
    return this.price - (this.price * this.discountPercentage) / 100;
  }

  getPriceWithTax(): number {
    return this.price - (this.price * this.taxPercentage) / 100;
  }
  
}
