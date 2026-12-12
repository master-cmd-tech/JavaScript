// class = (ES6 feature) provides a more structured and cleaner way to
//         work with objects compared to traditional constructor functions
//         ex. static keyword, encapsulation, inheritance 

class Product{
    constructor(name,price){
        this.name = name;
        this.price = price;
    }
    displayProduct(){
        console.log(`Product: ${this.name}`);
        console.log(`Price: $${this.price.toFixed(2)}`);
    }
    calculateTotal(saleTax){
        return this.price + (this.price* saleTax);
    }
}

const saleTax = 0.05;

const product1 = new Product("Shirt", 19.99);
const product2 = new Product("Coat", 29.50);
const product3 = new Product("Underwear", 100.00);

product1.displayProduct();
const total1 = product1.calculateTotal(saleTax);
console.log(`Your total price with tax is ${total1.toFixed(2)}`);

product2.displayProduct();
const total2 = product2.calculateTotal(saleTax);
console.log(`Your total price with tax is ${total2.toFixed(2)}`);

product3.displayProduct();
const total3 = product3.calculateTotal(saleTax);
console.log(`Your total price with tax is ${total3.toFixed(2)}`);
