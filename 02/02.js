const cidade = prompt("Digite a sua cidade:");
const msg = `Você é de ${cidade}!`;
alert(msg);
let age;

while (true) {
  const rawAge = prompt("Quantos anos você tem?");
  if (rawAge === null) {
    alert("Por favor, insira uma idade válida.");
    continue;
  }
  const parsedAge = Number(rawAge.trim());
  if (!Number.isNaN(parsedAge) && parsedAge > 0 && parsedAge <= 120) {
    age = parsedAge;
    break;
  }
  alert("Por favor, insira uma idade válida.");
}

let name;
while (true) {
  const rawName = prompt("Qual o seu nome?");

  if (rawName === null) {
    alert("Por favor, insira um nome válido.");
    continue;
  }

  const trimmedName = rawName.trim();

  if (trimmedName !== "" && Number.isNaN(Number(trimmedName))) {
    name = trimmedName;
    break;
  }

  alert("Por favor, insira um nome válido.");
}
let language;
while (true) {
  const rawLanguage = prompt(
    "Qual linguagem de programação você está estudando?",
  );

  if (rawLanguage === null) {
    alert("Por favor, insira uma linguagem válida.");
    continue;
  }

  const trimmedLanguage = rawLanguage.trim();

  if (trimmedLanguage !== "" && Number.isNaN(Number(trimmedLanguage))) {
    language = trimmedLanguage;
    break;
  }

  alert("Por favor, insira uma linguagem válida.");
}
const msg2 = `Olá ${name}, você tem ${age} anos e já está aprendendo ${language}!`;
alert(msg2);

const answer = prompt(
  `Você gosta de estudar ${language}? Responda com o número 1 para SIM ou 2 para NÃO.`,
);

if (answer == 1) {
  alert("Muito bom! Continue estudando e você terá muito sucesso.");
} else if (answer == 2) {
  alert("Ahh que pena... Já tentou aprender outras linguagens?");
} else {
  alert("Resposta inválida. Digite 1 para SIM ou 2 para NÃO.");
}
