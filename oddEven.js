//till limit print odd even
function showNumbers(limit){
    for(let i = 0; i <= limit ; i++){
        if(i % 2 === 0) console.log(i, "EVEN");
        else  console.log("ODD");
    }
}
let number = 14;
console.log(showNumbers(number));