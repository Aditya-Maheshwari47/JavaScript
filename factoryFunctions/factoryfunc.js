// factory function provides structure to create objects 

function createCircle(radius){
    return{
        radius,
        draw(){
            console.log('draw');
        }
    };
}

const circle1 = createCircle(4);
const circle2 = createCircle(5);

console.log(circle1);
console.log(circle2);
