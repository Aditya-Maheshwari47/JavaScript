function simpleInterest(principal, rate = 3.5 , years = 2){
    return principal * rate /100 * years;
}




console.log(simpleInterest(1000,5));
console.log(simpleInterest(1000,undefined,5)); //we can use undefined when dont want to give para

//Note -> give default parameeter in always end , so no need to use Undefined in between