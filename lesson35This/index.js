// this = reference to the object where THIS is used
//        (the object depends on the immediate context)
//        person.name = this.name

const person1 = {
    name: "Master",
    favFood: "Apple",
    sayHello: function(){console.log(`Hello! I am ${this.name}`)},
    eat: function(){console.log(`${this.name} is eating ${this.favFood}`)},
}
person1.sayHello();
person1.eat();

const person2 = {
    name: "Master2",
    favFood: "Banana",
    sayHello: function(){console.log(`Hello! I am ${this.name}`)},
    eat: function(){console.log(`${this.name} is eating ${this.favFood}`)},
}
person2.sayHello();
person2.eat();

console.log(this);