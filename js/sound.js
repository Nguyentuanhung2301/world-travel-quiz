const bgMusic=document.getElementById("bgMusic");

const correctSound=document.getElementById("correctSound");

const wrongSound=document.getElementById("wrongSound");

const finishSound=document.getElementById("finishSound");

const musicBtn=document.getElementById("musicBtn");

let musicOn=true;

function startMusic(){

    bgMusic.volume=0.35;

    bgMusic.play().catch(()=>{});

}

function playCorrect(){

    correctSound.currentTime=0;

    correctSound.play();

}

function playWrong(){

    wrongSound.currentTime=0;

    wrongSound.play();

}

function playFinish(){

    bgMusic.pause();

    finishSound.currentTime=0;

    finishSound.play();

}

musicBtn.onclick=function(){

    if(musicOn){

        bgMusic.pause();

        musicBtn.innerHTML="🔇";

    }

    else{

        bgMusic.play();

        musicBtn.innerHTML="🔊";

    }

    musicOn=!musicOn;

}