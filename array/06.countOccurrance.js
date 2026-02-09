const numbers = [1,2,3,4];

const count = countOccurrances(numbers,1);
console.log(count);

// function countOccurrances(array,searchElement){
//     let arr = array.reduce((accumulator, currentvalue) =>{
//         if(currentvalue === searchElement) return accumulator++;
//     },0)
//     return arr;
// }

function countOccurrances(array,searchElement){
    let arr = array.reduce((accumulator, currentvalue) =>{
        const occurrence  = (currentvalue === searchElement); 
        return accumulator+occurrence;
    },0)
    return arr;
}


 