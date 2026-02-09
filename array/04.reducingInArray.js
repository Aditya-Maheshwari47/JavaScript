//reduce()  method takes ( accumulator, current value) ---> return single value

//The final result of running the reducer across all
//elements of the array is a "single value".

let arr = [1,2,3,4];

let sum = arr.reduce((accumulator,currentValue) =>{  //return sum
    return accumulator+currentValue;
})
console.log(sum);

