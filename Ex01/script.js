let idade = [];
let maioridad = 0;
let posMaior = 0;

for (let i = 0; i < 4; i ++){
    idade[i] = Number(prompt("Qual a sua idade?"));

    if(i === 0 || idade[i] > maioridad){
        maioridad = idade[i];
        posMaior = i;
    }
}
alert("Maior idade digitada: " + maioridad + "\nPosição da Maior Idade" + posMaior);