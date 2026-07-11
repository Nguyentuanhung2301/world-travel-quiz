const intro = document.getElementById("intro-screen");

const game = document.getElementById("game-screen");

const startButton = document.getElementById("startBtn");

const markerLayer = document.getElementById("marker-layer");

startButton.onclick = function () {

    intro.style.display = "none";

    game.style.display = "block";

    createMarkers();

};

function createMarkers(){

    markerLayer.innerHTML = "";

    countries.forEach(country=>{

        const div=document.createElement("div");

        div.className="country";

            if(country.completed){

                div.classList.add("completed");

            }

        div.style.left=country.left+"%";

        div.style.top=country.top+"%";

        div.innerHTML=`

        <div class="marker"></div>

        <div class="country-name">${country.name}</div>

        `;

        div.addEventListener("click",function(){

    if(country.completed){

        return;

    }

    openPopup(country);

});

        markerLayer.appendChild(div);

    });

}

function updateProgress(){

    const completed=countries.filter(c=>c.completed).length;

    progressText.textContent=completed+" / "+countries.length;

    if(completed===countries.length){

        showCongratulations();

    }

}