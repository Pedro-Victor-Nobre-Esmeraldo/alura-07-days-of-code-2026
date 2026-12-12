let area = "";

while (area !== "front-end" && area !== "back-end") {
  const rawArea = prompt(
    "Você quer seguir para a área de Front-End ou Back-End? Digite 'Front-End' ou 'Back-End'.",
  );
  area = rawArea ? rawArea.trim().toLowerCase() : "";

  if (area !== "front-end" && area !== "back-end") {
    alert("Escolha inválida. Digite 'Front-End' ou 'Back-End'.");
  }
}

let stack = "";

if (area === "front-end") {
  while (stack !== "react" && stack !== "vue") {
    const rawStack = prompt(
      "Você está em Front-End. Quer aprender React ou Vue?",
    );
    stack = rawStack ? rawStack.trim().toLowerCase() : "";

    if (stack !== "react" && stack !== "vue") {
      alert("Escolha inválida. Digite 'React' ou 'Vue'.");
    }
  }
} else {
  while (stack !== "c#" && stack !== "java") {
    const rawStack = prompt("Você está em Back-End. Quer aprender C# ou Java?");
    stack = rawStack ? rawStack.trim().toLowerCase() : "";

    if (stack !== "c#" && stack !== "java") {
      alert("Escolha inválida. Digite 'C#' ou 'Java'.");
    }
  }
}

let pathChoice = "";

while (pathChoice !== "1" && pathChoice !== "2") {
  const rawPath = prompt(
    "Você quer seguir se especializando na área escolhida ou seguir se desenvolvendo para se tornar Fullstack? Digite 1 para Especializar ou 2 para Fullstack.",
  );
  pathChoice = rawPath ? rawPath.trim() : "";

  if (pathChoice === "1") {
    alert(
      `Ótima escolha! Focar em ${stack.toUpperCase()} vai te dar muita profundidade na área.`,
    );
  } else if (pathChoice === "2") {
    alert(
      "Excelente decisão! Expandir além da sua área principal vai ampliar sua visão de todo o sistema.",
    );
  } else {
    alert("Escolha inválida. Digite 1 para Especializar ou 2 para Fullstack.");
  }
}

const technologies = [];
let moreTech = "ok";

while (moreTech === "ok") {
  const rawMore = prompt(
    "Tem mais alguma tecnologia que você gostaria de aprender? Responda 'ok' para continuar ou qualquer outra coisa para encerrar.",
  );
  moreTech = rawMore ? rawMore.trim().toLowerCase() : "";

  if (moreTech === "ok") {
    let tech = "";

    while (!tech) {
      const rawTech = prompt("Qual tecnologia você gostaria de aprender?");
      tech = rawTech ? rawTech.trim() : "";

      if (!tech) {
        alert("Digite o nome de uma tecnologia válida.");
      }
    }

    technologies.push(tech);
    alert(`${tech} é uma excelente adição para o seu repertório de estudos!`);
  }
}

if (technologies.length > 0) {
  alert(`Tecnologias escolhidas para aprender: ${technologies.join(", ")}.`);
} else {
  alert(
    "Nenhuma tecnologia extra foi adicionada. Bom descanso e bons estudos!",
  );
}
