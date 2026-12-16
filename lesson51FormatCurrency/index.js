// .toLocaleString() = return a string with a language
//                     sensitive representation of a number

// Intl.NumberFormat()

// number.toLocaleString("locale",{options});

// "locale"   = specify the language (undefined = default set in browser)
//  "options" = object with formatting options

let number = 123456123123123.789;

// number = number.toLocaleString("en-US");
// number = number.toLocaleString("hi-IN");
// number = number.toLocaleString("de-De");
// number = number.toLocaleString(undefined);

// number = number.toLocaleString("en-US",{style:"currency", currency: "USD"});
// number = number.toLocaleString("hi-IN",{style:"currency", currency: "INR"});
// number = number.toLocaleString("de-DE",{style:"currency", currency: "EUR"})
number = number.toLocaleString("KZ",{style:"currency", currency: "KZT"})

console.log(number);