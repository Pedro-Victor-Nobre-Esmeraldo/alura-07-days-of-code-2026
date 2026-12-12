function getRandomIntInclusive(min, max) {
  return Math.floor(Math.random() * (max - min + 1) + min);
}
const number = getRandomIntInclusive(0, 10);

let chances = 1;
let counter = 3;
let word;

const question = prompt(
  "Oi, vamos jogar um jogo? Eu pensei em um número entre 0 e 10! Qual você acha que eu pensei?",
);
let guess = false;
if (question == number) {
  alert("Você acertou! Parabéns!");
} else {
  while (chances < 3) {
    if (counter - 1 !== 1) {
      word = "chances";
    } else {
      word = "chance";
    }
    let question2 = prompt(
      `Que pena, você não acertou. Tnete novamente, vocâ ainda tem mais ${counter - 1} ${word}!`,
    );
    if (question2 == number) {
      alert("Você acertou! Parabéns!");
      guess = true;
      break;
    }
    chances++;
    counter--;
  }
  if (!guess) {
    alert(`Que pena, você não conseguiu acertar. O número certo era ${number}`);
  }
}
