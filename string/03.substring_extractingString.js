//substring() is similar to slice().

// The difference is that start and end values less than 0
//  are treated as 0 in substring(). 

let str = "Apple, Banana, Kiwi";
let str1 = str.substring(-9,13);    //-9 --> 0
console.log(str1);

let str2 = str.substring(3);
console.log(str2);

