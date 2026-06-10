let nomes = [];
let alturas = [];
let continuar;

do {
    nomes.push(prompt("Digite o nome da pessoa:"));
    alturas.push(Number(prompt("Digite a altura da pessoa (em metros):")));

    continuar = prompt("Deseja cadastrar outra pessoa? (S/N)");
} while (continuar === "S" || continuar === "s");

// Considera a primeira pessoa como referência inicial
let maiorAltura = alturas[0];
let menorAltura = alturas[0];

let nomeMaior = nomes[0];
let nomeMenor = nomes[0];

// Procura maior e menor altura
for (let i = 1; i < alturas.length; i++) {

    if (alturas[i] > maiorAltura) {
        maiorAltura = alturas[i];
        nomeMaior = nomes[i];
    }

    if (alturas[i] < menorAltura) {
        menorAltura = alturas[i];
        nomeMenor = nomes[i];
    }
}

alert(
    "Maior altura: " + maiorAltura + "m\n" +
    "Pessoa: " + nomeMaior +
    "\n\nMenor altura: " + menorAltura + "m\n" +
    "Pessoa: " + nomeMenor
);