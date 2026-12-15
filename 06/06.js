const fruits = [];
const dairy = [];
const frozen = [];
const sweets = [];

const categories = [
  { name: "Frutas", items: fruits },
  { name: "Laticínios", items: dairy },
  { name: "Congelados", items: frozen },
  { name: "Doces", items: sweets },
];

function getAllItems() {
  return categories.flatMap((category) => category.items);
}

function formatSummary() {
  return [
    "Lista de compras:",
    `  Frutas: ${fruits.join(", ")}`,
    `  Laticínios: ${dairy.join(", ")}`,
    `  Congelados: ${frozen.join(", ")}`,
    `  Doces: ${sweets.join(", ")}`,
  ].join("\n");
}

while (true) {
  const hasItems = getAllItems().length > 0;
  const promptMessage = hasItems
    ? "Você deseja adicionar ou remover uma comida na sua lista de compras? Responda 'adicionar', 'remover' ou 'não'."
    : "Você deseja adicionar uma comida na sua lista de compras? Responda 'sim' ou 'não'.";

  const rawAction = prompt(promptMessage);
  const action = rawAction ? rawAction.trim().toLowerCase() : "não";

  if (action === "não" || action === "nao") {
    break;
  }

  if (action === "remover" && hasItems) {
    const currentItems = getAllItems();
    const rawTarget = prompt(
      `Itens atuais na lista: ${currentItems.join(", ")}\nQual item você deseja remover?`,
    );
    const target = rawTarget ? rawTarget.trim() : "";

    let removed = false;

    for (const category of categories) {
      const index = category.items.findIndex(
        (item) => item.toLowerCase() === target.toLowerCase(),
      );

      if (index !== -1) {
        const [removedItem] = category.items.splice(index, 1);
        removed = true;
        alert(`Item "${removedItem}" removido com sucesso!`);
        break;
      }
    }

    if (!removed) {
      alert("Não foi possível encontrar o item dentro da lista!");
    }

    continue;
  }

  if (action === "adicionar" || (action === "sim" && !hasItems)) {
    let food = "";
    while (!food) {
      const rawFood = prompt("Qual comida você deseja inserir?");
      food = rawFood ? rawFood.trim() : "";

      if (!food) {
        alert("Digite o nome de uma comida válida.");
      }
    }

    let categoryName = "";
    while (
      categoryName !== "frutas" &&
      categoryName !== "laticínios" &&
      categoryName !== "laticinios" &&
      categoryName !== "congelados" &&
      categoryName !== "doces"
    ) {
      const rawCategory = prompt(
        "Em qual categoria essa comida se encaixa? (Frutas, Laticínios, Congelados ou Doces)",
      );
      categoryName = rawCategory ? rawCategory.trim().toLowerCase() : "";

      if (
        categoryName !== "frutas" &&
        categoryName !== "laticínios" &&
        categoryName !== "laticinios" &&
        categoryName !== "congelados" &&
        categoryName !== "doces"
      ) {
        alert(
          "Categoria inválida. Escolha entre Frutas, Laticínios, Congelados ou Doces.",
        );
      }
    }

    if (categoryName === "frutas") {
      fruits.push(food);
    } else if (categoryName === "laticínios" || categoryName === "laticinios") {
      dairy.push(food);
    } else if (categoryName === "congelados") {
      frozen.push(food);
    } else if (categoryName === "doces") {
      sweets.push(food);
    }
  } else {
    alert("Opção inválida. Tente novamente.");
  }
}

const summary = formatSummary();
alert(summary);
console.log(summary);
