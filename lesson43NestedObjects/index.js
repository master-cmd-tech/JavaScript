// nested objects = Objects inside of other Objects.
//                  Allows you to represent more complex data structures
//                  Child Object is enclosed by a Parent Object

//                  Person{Address{}, ContactInfo{}}
//                  ShoppingCard{Keyboard{}, Mouse{}, Monitor{}}

const person = {
    fullName: "Master Piece",
    age: 30,
    isStudent: true,
    hobbies: ["karate","fishing","cooking"],
    address: {
        street: "124 Couch St.",
        city: "Portland",
        country: "USA",
    }
}
console.log(person.fullName);
console.log(person.age);
console.log(person.hobbies[2]);
console.log(person.address);
console.log(person.address.city);

for(const i in person.address){
    console.log(person.address[i]);
}

// ---------- EXAMPLE 2 -----------

class Address{
    constructor(street,address,country){
        this.street = street;
        this.address = address;
        this.country = country;
    }
}

class Person{
    constructor(name, age, ...address){
        this.name = name;
        this.age = age;
        this.address = new Address(...address);
    }
}

const person1 = new Person("Master", 30, "124 Couch St.","Portland","USA");
const person2 = new Person("Master2", 28, "222 Baker St.","London","England");

console.log(person1.name, person1.age);
console.log(person1.address);

console.log(person2.name, person2.age);
console.log(person2.address);