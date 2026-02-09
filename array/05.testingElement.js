//80.testing element inside array with condition
// every
// some


const arr = [11,22,33,-44,55];

//every
const allPositive = arr.every(function(value){
    return value >=0;
}) 

//some
const atLeastSomePositve = arr.some(function(value){
    return value >=0;
}) 

console.log(allPositive);
console.log(atLeastSomePositve);