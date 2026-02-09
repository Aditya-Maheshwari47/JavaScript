const circle = {
    radius : 1,
    draw(){
        console.log('drawing a circle')
    }
};

let another = {};

//1
another = Object.assign(circle);

console.log(circle);
console.log(another);

//2
const another2 = {...circle};
console.log(another2);
