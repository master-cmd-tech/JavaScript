// destructuring = extract values from arrays and objects,
//                 then assign them to variables in convenient way
//                 [] = to perform array destructuring
//                 {} = to perform object destructuring
//                 5 example

//----------- Example 1 -----------
// SWAP THE VALUE OF TWO VARIABLES
let a = 1;
let b = 2;

[a,b] = [b,a];

console.log(a, b);

//----------- Example 2 -----------
// SWAP 2 ELEMENTS IN AN ARRAY

const colors = ["red" , "blue", "green", "black", "white"];

[colors[0], colors[4],colors[1], colors[2]] = [colors[4], colors[0],colors[2], colors[1]];

console.log(colors);

//----------- Example 3 -----------
// ASIGN ARRAY ELEMENTS TO VARIABLES

const [firstColor, secondColor, thirdColor, ...extraColors] = colors;
console.log(firstColor);
console.log(secondColor);
console.log(thirdColor);
console.log(extraColors);

//----------- Example 4 -----------
// EXTRACT VALUES FROM OBJECTS

const person1 = {
    firstName: "Master",
    lastName: "Piece",
    age: 30,
    job: "cooking",
}
const person2 = {
    firstName: "Master2",
    lastName: "Piece2",
    age: 28,
}
const {firstName, lastName, age, job} = person1;
const {firstName: firstName1,lastName: lastName1, age: age1} = person2;

console.log(firstName, lastName, age, job);
console.log(firstName1, lastName1, age1);

//----------- Example 5 -----------
// EXTRACT VALUES FROM OBJECTS

function displayPerson({firstName, lastName, age, job="Unemployed"}){
    console.log(`name: ${firstName} ${lastName}`);
    console.log(`age: ${age} `);
    console.log(`job: ${job} `);
}

displayPerson(person1);
displayPerson(person2);