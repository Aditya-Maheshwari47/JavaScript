//Javascript strings are primitive and immutable:
// All string methods produce a new string without altering the original string.

let string1 = "Hello";

//does not support negative indices
console.log(string1.charAt(1));

//support negative indices -1 from end
let letter = string1.at(-1);
console.log(letter);

let string2 = "World";
console.log(string2.concat(" ",string1));
console.log(string2+" "+string1);

let text1 = "      Hello World!      ";
let text2 = text1.trim();
console.log(text2);

