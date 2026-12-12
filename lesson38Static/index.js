// static = keyword that defines properties or methods that belong
//          to a class itself rather that the objects created
//          from that class (class owns anything static, not the objects)

class MathUnil{
    static PI = 3.14159;

    static getDiameter(radius){
        return radius * 2;
    }
    static getCircumference(radius){
        return 2 * radius * this.PI;
    }
    static getArea(radius){
        return this.PI * Math.pow(radius,2);
    }
}
console.log(MathUnil.PI);
console.log(Math.PI);
console.log(MathUnil.getDiameter(10));
console.log(MathUnil.getCircumference(10));
console.log(MathUnil.getArea(10));

class User{
    static userCount = 0;

    constructor(name){
        this.name = name;
        User.userCount++;
    }

    static getUserCount(){
        console.log(`There are ${User.userCount} users`);
    }

    sayHello(){
        console.log(`Hello, my username is ${this.name}`);
    }
}
const user1 = new User("Master");
const user2 = new User("Master2");
const user3 = new User("Master3");

console.log(user1.name);
user1.sayHello();
console.log(user2.name);
user2.sayHello();
console.log(user3.name);
user3.sayHello();

User.getUserCount();
