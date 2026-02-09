
function countTruthy(array){
    let result = array.length;
    const falsyArray = [undefined, null, false, '', 0, NaN];
    for(element of array){                                          // for - of loop
        if (falsyArray.includes(element)) result--;
    }
    return result;
}
let array = [24,'rohan','',null];
console.log(countTruthy(array));