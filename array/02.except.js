const numbers = [1 , 2 , 3 , 4 , 5];

const output = except(numbers,[1,2]);
console.log(output);

function except(array,excluded){
    let output = [];
    for(element of array){
        if(!excluded.includes(element)){
            output.push(element);
        }

    }
    return output;
}

