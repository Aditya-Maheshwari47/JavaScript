// function declartion
function walk(){
    console.log("walk");
}

//anonymous function expression
let run = function(){
    console.log("run");   
};
let move = run;      //both pointing to same memory

console.log(move);
console.log(run);




