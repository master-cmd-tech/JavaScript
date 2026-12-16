// element selectors = Methods used to target and manipulate HTML elements
//                     They allow you to select one or multiple HTMl elements
//                     from the DOM (Document Object Model)

// 1. document.getElementById()      // ELEMENT OR NULL
// 2. document.getElementClassName() // HTML COLLECTION
// 3. document.getElementByTagName() // HTML COLLECTION
// 4. document.querySelector()       // ELEMENT OR NULL
// 5. document.querySelectorAll()    // NODELIST


const myHeading = document.getElementById("my-heading");
myHeading.style.backgroundColor = "yellow";
myHeading.style.textAlign = "center";

console.log(myHeading);

const fruits = document.getElementsByClassName("fruits")

console.log(fruits);

// fruits[0].style.backgroundColor = "yellow";

/* 
for(let fruit of fruits){
    fruit.style.backgroundColor = "yellow"
} */
// or
Array.from(fruits).forEach(fruit => {fruit.style.backgroundColor = "yellow";}); 

const h4Elements = document.getElementsByTagName("h4");
const liElements = document.getElementsByTagName("li");

console.log(h4Elements);

for(let h4Element of h4Elements){
    h4Element.style.backgroundColor = "yellow"
}

for(let liElement of liElements){
    liElement.style.backgroundColor = "lightgreen"
}
// document.querySelector()

const element = document.querySelector(".fruits");

element.style.backgroundColor = "lightcoral";

// document.querySelectorAll()

const foods = document.querySelectorAll("li");

foods[0].style.backgroundColor = "yellow";

foods.forEach(food => {food.style.backgroundColor = "yellow;"});

console.log(foods);