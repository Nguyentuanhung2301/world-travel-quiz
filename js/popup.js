const message = document.getElementById("message");

let currentCountry = null;
let currentQuestion = null;

const questionNumber = document.getElementById("questionNumber");
const questionText = document.getElementById("questionText");
const answers = document.getElementById("answers");

const popupScreen = document.getElementById("popup-screen");
const countryTitle = document.getElementById("countryTitle");
const closePopup = document.getElementById("closePopup");
function openPopup(country){

    currentCountry=country;

    currentQuestion=questions[country.id-1];

    popupScreen.style.display="flex";

    countryTitle.textContent=country.name;

    questionNumber.textContent="Câu "+country.id;

    questionText.textContent=currentQuestion.question;

    message.textContent="";

    message.className="";

    answers.innerHTML="";

    const labels=["A","B","C","D"];

    currentQuestion.answers.forEach((answer,index)=>{

        answers.innerHTML+=`

        <label class="answer-item">

            <input
                type="radio"
                name="answer"
                value="${index}">

            <strong>${labels[index]}.</strong>

            ${answer}

        </label>

        `;

    });

}

function closePopupWindow(){

    popupScreen.style.display="none";

}

closePopup.addEventListener("click",closePopupWindow);

const submitButton = document.getElementById("submitAnswer");

submitButton.addEventListener("click",checkAnswer);

function checkAnswer(){

    const selected=document.querySelector('input[name="answer"]:checked');

    if(!selected){

        message.textContent="Hãy chọn một đáp án.";

        message.className="message-error";

        return;

    }

    const answer=parseInt(selected.value);

    if(answer===currentQuestion.correct){

        playCorrect();

        message.textContent="✔ Chính xác!";

        message.className="message-success";

        setTimeout(function(){

            finishCountry();

        },800);

    }

    else{

        playWrong();

        message.textContent="✖ Sai rồi! Hãy thử lại.";

        message.className="message-error";

    }

}

function finishCountry(){

    popupScreen.style.display="none";

    currentCountry.completed=true;

    createMarkers();

    updateProgress();

}