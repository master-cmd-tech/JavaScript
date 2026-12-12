// inheritance = allows a new class to inherit properties and methods
//               from an existing class (parents -> child)
//               helps with code reusability

class Animal {
    alive = true;

    eat(){
        console.log(`This ${this.name} is eating`)
    }
    sleep(){
        console.log(`This ${this.name} is sleeping`)
    }
}
class Bear extends Animal{
    name = "bear";

    run(){
        console.log(`This ${this.name} is running`);
    }
}
class Fish extends Animal{
    name = "fish";

    swim(){
        console.log(`This ${this.name} is swimming`);
    }
}
class Hawk extends Animal{
    name = "hawk";

    fly(){
        console.log(`This ${this.name} is flying`);
    }
}

const bear = new Bear();
const fish = new Fish();
const hawk = new Hawk();

console.log(bear.alive);
fish.eat();
fish.sleep();

bear.run();
fish.swim();
hawk.fly();