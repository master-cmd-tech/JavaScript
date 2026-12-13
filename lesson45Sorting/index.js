// sort() = method used to sort elements of an arrays in place.
//          Sorts elements as strings in lexicographic order, not alphabetical
//          lexicographical = (alphabet + numbers + symbols) as strings

let fruits = ["apple","orange","banana","coconut","pineapple"];
let numbers = [1,10,5,6,3,2,7,9];

fruits.sort();
numbers.sort((a,b) => a - b);

console.log(fruits);
console.log(numbers);

// -------- Example 2 --------

const people = [{name:"Spongebob", age: 30,gpa:3.0},
                {name:"Patrick", age: 37,gpa:1.5},
                {name:"Squidward", age: 51,gpa:2.5},
                {name:"Sandy", age: 27,gpa:4.0}];

people.sort((a,b) => a.gpa - b.gpa);
console.log(people);

people.sort((a,b) => a.name.localeCompare(b.name));
console.log(people);