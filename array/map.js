//map() creates a new array by applying a function to each element.
//we can map to number, string , objects as well

// we can loop map with filter any to get output accordingly

let arr= [2, 4, 6, 8];
console.log(arr);

let updatedArr = arr.map(val=> val+2)
console.log(updatedArr);

let withListTag = updatedArr.map(val => '<li>'+ val + '</li>');
console.log(withListTag);

//map with objects

const withObjects = arr.map(n =>(
    {
        value: n
    }
)) 
console.log(withObjects);












