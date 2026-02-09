//sum of multiples of 3 and 5
function showNumbers(limit){
    let sum = 0;
    for(let i = 1; i <= limit ; i++){
        if(i % 3 == 0 || i % 5 == 0){
            sum += i;
        }
    }
    return sum;
}
let number = 10;
console.log(showNumbers(number));