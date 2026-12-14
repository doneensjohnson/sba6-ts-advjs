export class Product {
    id;
    title;
    category;
    price;
    discountPercentage;
    taxPercentage;
    constructor(id, title, category, price, discountPercentage, taxPercentage) {
        this.id = id;
        this.title = title;
        this.category = category;
        this.price = price;
        this.discountPercentage = discountPercentage;
        this.taxPercentage = taxPercentage;
    }
    displayDetails() {
        return `${this.id} 
    is for ${this.title} 
    in ${this.category} 
    costs $${this.price} 
    and has a ${this.discountPercentage}% discount`;
    }
    getPriceWithDiscount() {
        return this.price - (this.price * this.discountPercentage) / 100;
    }
    getPriceWithTax() {
        return this.price - (this.price * this.taxPercentage) / 100;
    }
}
//# sourceMappingURL=Product.js.map