"use strict";

const score0 = document.querySelector("#score--0");
const score1 = document.querySelector("#score--1");
const current0 = document.querySelector("#current--0");
const current1 = document.querySelector("#current--1");
const player0 = document.querySelector(".player--0");
const player1 = document.querySelector(".player--1");
const dice = document.querySelector(".dice");
const rollDice = document.querySelector(".btn--roll");
const holdDice = document.querySelector(".btn--hold");
const resetGame = document.querySelector(".btn--new");

score0.textContent = 0;
score1.textContent = 0;
dice.classList.add("hidden");

let scores = [0, 0];
let currentScore = 0;
let activePlayer = 0;
let gameStatus = true;

function passPlayer() {
  document.getElementById(`current--${activePlayer}`).textContent = 0;
  currentScore = 0;
  activePlayer = activePlayer === 0 ? 1 : 0;
  player0.classList.toggle("player--active");
  player1.classList.toggle("player--active");
}

rollDice.addEventListener("click", function () {
  if (gameStatus) {
    //Gera um valor aleatório para o dado
    const diceValue = Math.trunc(Math.random() * 6) + 1;

    //Mostra o dado na tela
    document.querySelector(".dice").classList.remove("hidden");
    dice.src = `./images/dice-${diceValue}.png`;

    //Checa a rolagem
    if (diceValue !== 1) {
      //Soma o valor ao score
      currentScore += diceValue;
      document.getElementById(`current--${activePlayer}`).textContent =
        currentScore;
    } else {
      passPlayer();
    }
  }
});

holdDice.addEventListener("click", function () {
  if (gameStatus) {
    //Adiciona o Score ao Score Total do jogador
    scores[activePlayer] += currentScore;

    //Mostra o Score Total na tela
    activePlayer === 0
      ? (score0.textContent = scores[0])
      : (score1.textContent = scores[1]);

    //Checa se o jogador venceu o jogo
    if (scores[activePlayer] >= 15) {
      document
        .querySelector(`.player--${activePlayer}`)
        .classList.add("player--winner");
      gameStatus = false;
      dice.classList.add("hidden");
    } else {
      passPlayer();
    }
  }
});

resetGame.addEventListener("click", function () {
  //Zera os valores na tela
  score0.textContent = 0;
  score1.textContent = 0;
  current0.textContent = 0;
  current1.textContent = 0;
  scores = [0, 0];
  currentScore = 0;

  //Remove o indicativo de vencedor
  document
    .querySelector(`.player--${activePlayer}`)
    .classList.remove("player--winner");

  gameStatus = true;

  //Passa para outro jogador caso o vencedor seja o Player 2
  if (activePlayer === 1) {
    passPlayer();
  }
});
