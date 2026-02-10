// There are 3 methods for extracting a part of a string:

// slice(start, end)
// substring(start, end)
// substr(start, length)

let string1 = "Hello";
let string2 = "World";

console.log("slice,substring,substr---->");
console.log(string1.slice(0,2));   // end not included (index to index)
console.log(string1.substring(0,2));  
console.log(string1.substr(0,2));

console.log("-----------------");
let text = "Apple, Banana, Kiwi";

console.log("slice - text.slice(5,6)");
let part = text.slice(5,6);
console.log(part);

console.log("slice - text.slice(-12)");
let partFromEnd = text.slice(-12);
console.log(partFromEnd);

console.log("------------------------\n");

console.log( "from position -12 to position -6:");

let partWithNegativeIndices = text.slice(-12, -6);
console.log(partWithNegativeIndices);

