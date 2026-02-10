//substr() method is removed (deprecated) in the latest JavaScript standard.
//Use substring() or slice() instead

// substr(start index, no. of character)

let str = "Apple, Banana, Kiwi";
let part = str.substr(7, 2);

console.log(part);

let part2 = str.substr(7);

console.log(part2);

let part3 = str.substr(-7);

console.log(part3);