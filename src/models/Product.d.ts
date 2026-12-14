export declare class Product {
    id: number;
    title: string;
    category: string;
    price: number;
    discountPercentage: number;
    taxPercentage: number;
    constructor(id: number, title: string, category: string, price: number, discountPercentage: number, taxPercentage: number);
    displayDetails(): string;
    getPriceWithDiscount(): number;
    getPriceWithTax(): number;
}
//# sourceMappingURL=Product.d.ts.map