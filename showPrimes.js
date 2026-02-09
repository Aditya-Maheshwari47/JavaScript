//show prime numbers till limit
function showPrimes(limit){
    for(let number = 2; number <= limit; number++){
        if (isPrime(number)) console.log(number);
    }
}

function isPrime(number){
        for(let factor = 2; factor <number; factor++){
            if(number % factor === 0){
                return false;
            }
        }
    return true;
}
let number = 10;
console.log(showPrimes(number));