let nome = [];
let sexo = [];
let salarios = [];

for (let i = 0; i < 5; i++){
    nome[i] = prompt("Digite o nome do funcionário:");
    sexo[i] = prompt("Digite o gênero do funcionário: F/M");
    salarios[i] = Number(prompt("Digite o salário do funcionário:"));
}
let resultado = "Funcionários com salários acima de 5.000"

for (let i = 0; i < 5; i++){
    if ((sexo[i] === "F" || sexo[i] === "f") && salarios[i] > 5000){
        resultado += 
        "Nomes: " + nome[i] +
        "\nSexo:" + sexo[i] +
        "\nSalários" + salarios[i] +
        "\n\n"
    }
}