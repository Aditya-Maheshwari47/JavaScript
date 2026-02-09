//till speedlimit --> ok
// on every +5 -> 1 point
// 12 points -> Suspended
function demeritPoints(speed){
    const speedLimit = 50;
    if(speed > speedLimit){
        let points = Math.floor((speed - speedLimit) / 5);
        if(points >= 12){
            return "Suspended";
        }
        return `${points} points`;
    }
    else {
        return 'ok';
    }
}
let number = 74;
console.log(demeritPoints(number));