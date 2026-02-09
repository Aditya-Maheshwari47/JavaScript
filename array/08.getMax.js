const arr = [1,2,3,4];
const max = getMax2(arr);

console.log(max);

//approch 1
function getMax(array){
    let currMax = array[0];
    let arr = array.reduce((accumulator, currentValue) =>{
        currMax = (currentValue > currMax) ? currentValue : currMax;
        accumulator = currMax;
        return accumulator;
    })

    return arr;
}
//approch 2

function getMax2(array){
    return array.reduce((accumulator, currentValue) =>{
        if (currentValue > accumulator) return currentValue ;
        return accumulator;
    })
}

