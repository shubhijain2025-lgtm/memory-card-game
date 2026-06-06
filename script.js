let matchedPairs = 0;
let moves = 0;

const cards = [
    "dog",
    "dog",
    "cat",
    "cat",
    "fox",
    "fox",
    "rabbit",
    "rabbit"
];

cards.sort(() => Math.random() - 0.5);

const gameBoard =
document.querySelector(".game-board");

let firstCard = null;
let secondCard = null;

cards.forEach((animal) => {

    const card =
    document.createElement("div");

    card.classList.add("card");

    card.dataset.animal = animal;

    gameBoard.appendChild(card);

});

const allCards =
document.querySelectorAll(".card");

allCards.forEach((card) => {

    card.addEventListener("click", () => {

        if(card === firstCard){
    return;
}

    const animal =
    card.dataset.animal;

    card.innerHTML =
    `<img src="images/${animal}.png">`;

    if(firstCard === null){

        firstCard = card;

    }

    else{

    secondCard = card;

    moves++;

    document.getElementById("moves")
    .textContent = moves;

    checkMatch();

}

});

});

function checkMatch(){

    if(
        firstCard.dataset.animal ===
        secondCard.dataset.animal
    ){

        console.log("Match");
        matchedPairs++;

        if(matchedPairs === 4){

    alert("🎉 Congratulations! You Won!");

}

        firstCard = null;
        secondCard = null;

    }

    else{

        console.log("Wrong");

        setTimeout(() => {

            firstCard.innerHTML = "";
            secondCard.innerHTML = "";

            firstCard = null;
            secondCard = null;

        },1000);

    }

}

const restartBtn =
document.getElementById("restartBtn");

restartBtn.addEventListener("click", () => {

    location.reload();

});