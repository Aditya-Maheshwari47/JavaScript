const arr = [2, 3, 1];
arr.reverse();
console.log(arr);
arr.sort();
console.log(arr);


const arrObject = [
    {id : 1, name : 'Nodejs'},
    {id : 2, name : 'javascript'}
    // {id : 3, name : 'c++'}
]

arrObject.sort(function(a,b){     // without ascii
    if(a.name < b.name) return -1;
    if(a.name > b.name) return 1;
    else return 0;
}
)


console.log(arrObject);

arrObject.sort(function(a,b){     // with ascii

    const aName = a.name.toLowerCase();
    const bName = b.name.toLowerCase();
    if(aName < bName) return -1;
    if(aName > bName) return 1;
    else return 0;
}
)
console.log(arrObject);



