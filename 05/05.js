const fruits = [];
const dairy = [];
const frozen = [];
const sweets = [];

let addItem = "sim";

while (addItem === "sim") {
  const rawAnswer = prompt(
    "Você deseja adicionar uma comida na sua lista de compras? Responda 'sim' ou 'não'.",
  );
  addItem = rawAnswer ? rawAnswer.trim().toLowerCase() : "não";

  if (addItem !== "sim") {
    break;
  }

  let food = "";
  while (!food) {
    const rawFood = prompt("Qual comida você deseja inserir?");
    food = rawFood ? rawFood.trim() : "";

    if (!food) {
      alert("Digite o nome de uma comida válida.");
    }
  }

  let category = "";
  while (
    category !== "frutas" &&
    category !== "laticínios" &&
    category !== "laticinios" &&
    category !== "congelados" &&
    category !== "doces"
  ) {
    const rawCategory = prompt(
      "Em qual categoria essa comida se encaixa? (Frutas, Laticínios, Congelados ou Doces)",
    );
    category = rawCategory ? rawCategory.trim().toLowerCase() : "";

    if (
      category !== "frutas" &&
      category !== "laticínios" &&
      category !== "laticinios" &&
      category !== "congelados" &&
      category !== "doces"
    ) {
      alert(
        "Categoria inválida. Escolha entre Frutas, Laticínios, Congelados ou Doces.",
      );
    }
  }

  if (category === "frutas") {
    fruits.push(food);
  } else if (category === "laticínios" || category === "laticinios") {
    dairy.push(food);
  } else if (category === "congelados") {
    frozen.push(food);
  } else if (category === "doces") {
    sweets.push(food);
  }
}

const summary = [
  "Lista de compras:",
  `  Frutas: ${fruits.join(", ")}`,
  `  Laticínios: ${dairy.join(", ")}`,
  `  Congelados: ${frozen.join(", ")}`,
  `  Doces: ${sweets.join(", ")}`,
].join("\n");

alert(summary);
console.log(summary);
