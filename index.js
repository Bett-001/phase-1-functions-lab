// Calculates distance in blocks from HQ (42nd Street)
function distanceFromHqInBlocks(pickuplocation){
const hq=42
return Math.abs(pickuplocation-hq);}

function distanceFromHqInFeet(pickuplocation) {
    return distanceFromHqInBlocks(pickuplocation)*264;
}
// call the distanceFromHqInBlocks function from inside the distanceFromHqInFeet function,
  // passing the argument from distanceFromHqInFeet into distanceFromHqInBlocks

  // the return value of distanceFromHqInBlocks can then be used to calculate feet

function distanceTravelledInFeet(start, destination){
return Math.abs(destination - start) * 264;
}
function calculatesFarePrice(start, destination){
const distance = distanceTravelledInFeet(start, destination);

if (distance <400) {
return 0; //free ride   
}
else if (distance > 400 && distance <=2000) {
    return (distance-400)* 0.02; //2/400
}else if (distance > 2000 && distance<= 2500)
{return 25;}
else {return 'cannot travel that far';
}
}


