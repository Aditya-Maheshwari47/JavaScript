// we can modify global declared variable in local also BUT we should avoid 

// let vs var
// Unlike let, var is not limited to block where defined But limited to Function it is defined
// therefore var not prefered
// block-scope -- const,let
// function-scope -- var

//global access
let s = 'start';

function start(){
    const a = "hiii";   //local access
    console.log(a);
    console.log(s); 
    
}
start();
