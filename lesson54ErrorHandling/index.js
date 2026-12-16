// Error = An Object that is created to represent a problem that occurs
//         Occurs often with user input or establishing a connection

// try { } = Encloses code that might potentially cause an error
// catch { } = Catch and handle any thrown Errors from try { }
// finally { } = (optional) Always execute. Used mostly for clean up
//               ex. close files, close connections, release resources

try{
    console.log(x);
    // NETWORK ERRORS
    // PROMISE REJECTION
    // SECURITY ERRORS
}
catch(error) {
    console.error(error);
}
finally{
    // CLOSE FILES
    // CLOSE CONNECTIONS
    // RELEASE RESOURCES
    console.log("This always executes");
}
console.log("This is the end of program!");

try{
const dividend = window.prompt("Enter a dividend: ");
const divisor = window.prompt("Enter a divisor: ");

if(divisor == 0){
    throw new Error("You can't divide by zero!");
}
if(isNaN(dividend) || isNaN(divisor)){
    throw new Error("Input a number!");
}

const result = dividend / divisor;
console.log(result);
}
catch(error){
    console.error(error);
}
console.log("This is the end of program!");