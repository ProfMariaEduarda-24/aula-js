function positivonegativonumero () {

    let positivonegativonumero = parseInt(prompt("Digite um número"));

    if (positivonegativonumero > 0) {
        alert("Número Positivo");
    } else if ( positivonegativonumero < 0) {
        alert("Número Negativo");
    } else {
        alert("O número é zero");
    }
}

function maioridade () {

    let maioridade = parseInt(prompt("Digite uma idade"));

    if (maioridade >= 18) {
        alert("Maior de Idade");
    } else if ( maioridade < 18) {
        alert("Menor de Idade");
    } 
}
function verificarSenha() {

    let senha = prompt("Digite sua senha");

    let senhaCorreta = "1234";

    if (senha === senhaCorreta) {
        alert("Acesso permitido");

    } else {
        alert("Senha incorreta");
    }

}


function promocaoLoja() {

    let valorCompra = parseFloat(prompt("Digite o valor total da compra"));

    if (valorCompra >= 100) {

        let desconto = valorCompra * 0.10;
        let valorFinal = valorCompra - desconto;

        alert("Você ganhou 10% de desconto!\n" +
              "Valor da compra: R$ " + valorCompra.toFixed(2) + "\n" +
              "Desconto: R$ " + desconto.toFixed(2) + "\n" +
              "Valor final: R$ " + valorFinal.toFixed(2));

    } else {

        alert("Você não ganhou desconto.\n" +
              "Valor final: R$ " + valorCompra.toFixed(2));

    }
}

function nota() {
    let nota = Number(prompt("Digite a nota final do aluno:"));

if (nota >= 7) {
    alert("Aluno aprovado!");
} 
else if (nota >= 5) {
    alert("Aluno em recuperação!");
} 
else {
    alert("Aluno reprovado!");
}
}

function temperatura () {
    let temperatura = Number(prompt("Digite a temperatura atual:"));

if (temperatura < 15) {
    alert("Está frio!");
}
else if (temperatura <= 24) {
    alert("Está agradável!");
}
else {
    alert("Está quente!");
}
}

function velocidade() {
    let velocidade = Number(prompt("Digite a velocidade do veículo:"));

if (velocidade > 60) {

    let excesso = velocidade - 60;
    let multa = excesso * 5;

    alert("Você ultrapassou o limite de velocidade!");
    alert("Velocidade excedida: " + excesso + " km/h");
    alert("Valor da multa: R$ " + multa.toFixed(2));

}
else {
    alert("Você respeitou o limite de velocidade. Boa viagem!");
}
}

function numero () {
    let numero = Number(prompt("Digite um número inteiro:"));

if (numero % 2 == 0) {
    alert("O número é PAR!");
}
else {
    alert("O número é ÍMPAR!");
}
}



/*
OPERADORES RELACIONAIS

IGUALDADE        ===
MAIOR             >
MAIOR OU IGUAL    >=
MENOR             <
MENOR OU IGUAL    <=
INDIFERENTE       !==
*/


