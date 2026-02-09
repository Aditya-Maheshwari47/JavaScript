function fizzBuzz(input){
    if(input % 3 === 0 && input % 3 === 0){
        return "fizzBuzz";
    } else if(input % 3 === 0){
        return "fizz";
    } else if(input % 5 === 0){
        return "Buzz";
    } else if(typeof(input) !== Number ){
        return "Not a Number";
    } 
    else {
        return input;
    }
}

let number = 'sdds';
console.log(fizzBuzz(number));