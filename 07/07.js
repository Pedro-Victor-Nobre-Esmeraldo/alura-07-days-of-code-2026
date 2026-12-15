function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  return a / b;
}

function readNumber(message) {
  while (true) {
    const rawValue = prompt(message);

    if (rawValue === null) {
      alert("Entrada cancelada. Digite um número válido.");
      continue;
    }

    const trimmed = rawValue.trim();
    if (trimmed === "") {
      alert("Por favor, insira um número.");
      continue;
    }

    const parsed = Number(trimmed);
    if (!Number.isNaN(parsed) && Number.isFinite(parsed)) {
      return parsed;
    }

    alert("Valor inválido. Digite apenas um número.");
  }
}

while (true) {
  const rawOperation = prompt(
    "Escolha uma operação: soma, subtração, multiplicação, divisão ou sair.",
  );

  if (rawOperation === "") {
    alert("Até a próxima");
    break;
  }

  const operation = rawOperation.trim().toLowerCase();

  if (operation === "sair") {
    alert("Até a próxima");
    break;
  }

  if (
    operation !== "soma" &&
    operation !== "subtração" &&
    operation !== "subtracao" &&
    operation !== "multiplicação" &&
    operation !== "multiplicacao" &&
    operation !== "divisão" &&
    operation !== "divisao"
  ) {
    alert(
      "Opção inválida. Escolha entre soma, subtração, multiplicação, divisão ou sair.",
    );
    continue;
  }

  const firstNumber = readNumber("Digite o primeiro número:");
  const secondNumber = readNumber("Digite o segundo número:");

  let result;

  switch (operation) {
    case "soma":
      result = add(firstNumber, secondNumber);
      alert(`Resultado da soma: ${result}`);
      break;

    case "subtração":
    case "subtracao":
      result = subtract(firstNumber, secondNumber);
      alert(`Resultado da subtração: ${result}`);
      break;

    case "multiplicação":
    case "multiplicacao":
      result = multiply(firstNumber, secondNumber);
      alert(`Resultado da multiplicação: ${result}`);
      break;

    case "divisão":
    case "divisao":
      if (secondNumber === 0) {
        alert("Não é possível dividir por zero.");
        break;
      }
      result = divide(firstNumber, secondNumber);
      alert(`Resultado da divisão: ${result}`);
      break;
  }
}
