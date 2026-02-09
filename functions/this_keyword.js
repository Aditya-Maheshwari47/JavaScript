//method-> object 
//function -> global(window,global)

const video = {
    title: "a",
    play(){
        console.log(this);
    }
}
// this point to object
// video.play(); 
video.stop = function(){
    console.log(this);
}
video.stop();

// global --> window
function playVideo(){
    console.log(this);
    
}
playVideo();



