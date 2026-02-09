//functionwill take two inputs min ,max and returns array of all numbers in between

const numbers = arrayFromRange(-10,4);

console.log(numbers);
function arrayFromRange(min, max){
    let output = [];
    for(let i = min ; i <= max ; i++){
        output.push(i);
    }
    return output;
}
