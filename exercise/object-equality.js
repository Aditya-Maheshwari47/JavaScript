let address1 = new Address('a','b', 'c');
let address2 = new Address('a','B', 'c');

// constructor function
function Address(street, city, zipCode){
    this.street = street,
    this.city = city,
    this.zipCode = zipCode
}

console.log(address2);

function areEqual(address1, address2){
    const keys1 = Object.keys(address1);
    const keys2 = Object.keys(address2);

    if(keys.length !== keys.length){
        return false;
    }

    for(let key in address1){
        if(address1[key] !== address2[key]){
            return false;
        }
    }
    return true;
}
// function areEqual(address1, address2){
//     return address1.street === address2.street &&
//     address1.city === address2.city &&
//     address1.zipCode === address2.zipCode ;
// }

// check values + same memory allocation
function areSame(address1, address2){ 
    return address1 === address2;

}
console.log(areEqual(address1,address2));