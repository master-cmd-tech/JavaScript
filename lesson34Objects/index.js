// object = A collection of related properties and/or methods
//          Can represent real world objects (people, products, places)
//          object = {key: value,
//                    function()}

const person1 = {
    firstName: "Master" ,
    lastName: "Piece" ,
    age: 30,
    isEmployed: true,
    sayHello: function(){console.log("Hello! I am ... ")},
}
const person2 = {
    firstName: "Master2" ,
    lastName: "Piece2" ,
    age: 29,
    isEmployed: false,
    sayHello: () => console.log("Hello! I am the"),
}
console.log(person1);
console.log(person1.firstName, person1.lastName, person1.age,person1.isEmployed);
person1.sayHello();

console.log(person2);
console.log(person2.firstName, person2.lastName, person2.age,person2.isEmployed);
person2.sayHello();