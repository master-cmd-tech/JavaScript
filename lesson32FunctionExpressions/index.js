// function declaration = define a reusable block of code
//                        that performs a specific task

function hello1(){
    console.log("Hello");
}

// function expressions = a way to define functions as
//                        values or variables

const hello = function(){
    console.log("Hello");
}

setTimeout(hello,3000);

setTimeout(function(){
    console.log("Hello");
},3000);

const numbers = [1,2,3,4,5,6];
const square = numbers.map(function(element){
    return Math.pow(element,2);
});

console.log(square);

/* function square(element){
    return Math.pow(element,2);
} */

const cube = numbers.map(function(element){
    return Math.pow(element,3);
});

console.log(cube);

const evenNums = numbers.filter(function(element){
    return element % 2 === 0;
})

console.log(evenNums);

const oddNums = numbers.filter(function(element){
    return element % 2 !== 0;
})

console.log(oddNums);

const total = numbers.reduce(function(accumulator, element){
    return accumulator + element;
})

console.log(total);