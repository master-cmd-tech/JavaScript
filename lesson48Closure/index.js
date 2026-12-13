// closure = A function defined inside of another function,
//           the inner function has access to the variables
//           and scope of the outer function.
//           Allows for private variables and state maintenance 
//           Used frequently in JS frameworks: React, Vue, Angular

function outer(){

    let message = "Hello";

    function inner(){
        console.log(message);
    }
    inner();
}
outer();

// ----------- EXAMPLE 2 ------------

function createCounter(){
    let count = 0;
    function increment(){
        count++;
        console.log(count);
    }
    function getCount(){
        return count;
    }
    return {increment,getCount}
}
const counter = createCounter();
counter.increment();
counter.increment();

console.log(counter.getCount());

// ----------- EXAMPLE 3 ------------

function createGame(){
    let score = 0;

    function increaseScore(points){
        score += points;
        console.log(`+${points}pts`)
    }

    function decreaseScore(points){
        score -= points;
        console.log(`-${points}pts`)
    }

    function getScore(){
        return score;
    }
    return {increaseScore,decreaseScore,getScore}
}
const game = new createGame();
game.increaseScore(5);
game.increaseScore(6);
game.decreaseScore(3);
console.log(game.getScore());
