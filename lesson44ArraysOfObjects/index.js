
const fruits = [{name:"apple",color: "red", calories: 95},
                {name:"orange",color: "orange", calories: 45},
                {name:"banana",color: "yellow", calories: 105},
                {name:"coconut",color: "white", calories: 159},
                {name:"pineapple",color: "yellow", calories: 295}];

fruits.push({name:"grapes", color: "purple", calories: 62});
// fruits.splice(4,5);

console.log(fruits);
                
// ----------- forEach() ------------

fruits.forEach(fruit => console.log(fruit.name, fruit.color, fruit.calories));

// ----------- map() ------------

const fruitsName = fruits.map(fruit => fruit.name);
console.log(fruitsName);

// ----------- filter() ------------

const yellowFruits = fruits.filter(fruit => fruit.color === "yellow");
const lowCalFruits = fruits.filter(fruit => fruit.calories <= 100);

console.log(yellowFruits);
console.log(lowCalFruits);

// ----------- reduce() ------------

const maxFruits = fruits.reduce((max, fruit) => fruit.calories > max.calories ? fruit : max);
const minFruits = fruits.reduce((min, fruit) => fruit.calories < min.calories ? fruit : min);

console.log(maxFruits);
console.log(minFruits);