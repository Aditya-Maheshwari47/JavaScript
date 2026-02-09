let numbers = [1,2,3,4];
const output = move(numbers, 0, 1);

console.log(output);

function move(array, index, offset){
    const output = [...array];
    const position = index + offset;
    if(position >= output.length  || position < 0){ //position negative
        console.error("Invalid offset");
        return;
    }
    const deletedElement = output.splice(index,1)[0];
    output.splice(index + offset,0,deletedElement);
    return output;
}



// function move(jdj, index, offset){
//     const array = [...jdj];

//     if(offset > 0){
//         let temp = index;
//         while(index++ && index < array.length){
//             if(index === offset){
//                 let temp = array[offset];
//                 array[offset] = array[index];
//                 array[index] = temp;
//             }
//         }
//     } if(offset < 0){
//         let temp = index;
//         while(index-- && index > 0){
//             if(index === offset){
//                 let temp = array[offset];
//                 array[offset] = array[index];
//                 array[index] = temp;
//             }
//         }
//     }
//     return array;
// } 