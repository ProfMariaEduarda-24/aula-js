function positivonegativonumero() {

    let positivonegativonumero = parseInt(prompt("Digite um número"));

    if (positivonegativonumero > 0) {
        alert("Número Positivo");
    } else if (positivonegativonumero < 0) {
        alert("Número Negativo");
    } else {
        alert("O número é zero");
    }
}

function maioridade() {

    let maioridade = parseInt(prompt("Digite uma idade"));

    if (maioridade >= 18) {
        alert("Maior de Idade");
    } else if (maioridade < 18) {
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

function temperatura() {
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

function numero() {
    let numero = Number(prompt("Digite um número inteiro:"));

    if (numero % 2 == 0) {
        alert("O número é PAR!");
    }
    else {
        alert("O número é ÍMPAR!");
    }
}

function idadeCarteira() {

    let idade = Number(prompt("Digite sua idade:"));
    let carteira = prompt("Você possui carteira de habilitação? (sim ou não)");

    if (idade >= 18 && carteira.toLowerCase() === "sim") {
        alert("Você está autorizado a dirigir!");
    } else {
        alert("Você NÃO está autorizado a dirigir!");
    }

}




function notaAluno() {

    let nota1 = Number(prompt("Digite a nota 1 do aluno:"));
    let nota2 = Number(prompt("Digite a nota 2 do aluno:"));
    let nota3 = Number(prompt("Digite a nota 3 do aluno:"));
    let frequencia = Number(prompt("Digite o percentual de frequência:"));

    let media = (nota1 + nota2 + nota3) / 3;

    let situacao;

    if (media >= 7 && frequencia >= 75) {
        situacao = "Aprovado";
    } else {
        situacao = "Reprovado";
    }

    alert(
        "Média final: " + media.toFixed(2) +
        "\nFrequência: " + frequencia + "%" +
        "\nSituação: " + situacao
    );
}

function diaDescanso() {
    let dia = Number(prompt("Digite o dia da semana sendo 1 para domingo até 7 para sábado"));

    if (dia === 1 || dia === 7) {
        alert("É dia de descanso!");
    } else if (dia >= 2 && dia <= 6) {
        alert("É dia útil!");
    } else {
        alert("Dia inválido! Digite um número de 1 a 7.");
    }
}

function freteGratis() {

let valorCompra = Number(prompt("Digite o valor da compra:"));
let premium = prompt("Você possui assinatura premium? (sim ou não)").toLowerCase();

if (valorCompra >= 200 || premium === "sim") {
    alert("Você tem direito ao frete grátis!");
} else {
    alert("Você não tem direito ao frete grátis.");
}

}

function intervalo() {

let numero = Number(prompt("Digite um número:"));

if (numero >= 10 && numero <= 50) {
    alert("Dentro do intervalo");
} else {
    alert("Fora do intervalo");
}
}

function vogal() {

let letra = prompt("Digite uma letra minúscula:");

if (letra === "a" || letra === "e" || letra === "i" || letra === "o" || letra === "u") {
    alert("É uma vogal");
} else {
    alert("Não é uma vogal");
}
}

function temperaturaConversao() {

let temperatura = Number(prompt("Digite a temperatura:"));
let unidade = prompt("Digite a unidade de origem (Celsius ou Fahrenheit):").toLowerCase();

if (unidade === "celsius") {
    let fahrenheit = (temperatura * 9 / 5) + 32;
    alert("Temperatura convertida: " + fahrenheit + " °F");

} else if (unidade === "fahrenheit") {
    let celsius = (temperatura - 32) * 5 / 9;
    alert("Temperatura convertida: " + celsius + " °C");

} else {
    alert("Unidade inválida!");
}
}

function verificarTemperatura  () {

    let temperatura = Number(prompt("Digite a temperatura:"));

let origem = prompt("Digite a unidade de origem (C, F ou K):").toUpperCase();

let destino = prompt("Digite a unidade de destino (C, F ou K):").toUpperCase();

let resultado;

if (origem === "C" && destino === "F") {
    resultado = (temperatura * 9 / 5) + 32;

} else if (origem === "C" && destino === "K") {
    resultado = temperatura + 273.15;

} else if (origem === "F" && destino === "C") {
    resultado = (temperatura - 32) * 5 / 9;

} else if (origem === "F" && destino === "K") {
    resultado = (temperatura - 32) * 5 / 9 + 273.15;

} else if (origem === "K" && destino === "C") {
    resultado = temperatura - 273.15;

} else if (origem === "K" && destino === "F") {
    resultado = (temperatura - 273.15) * 9 / 5 + 32;

} else if (origem === destino && ["C", "F", "K"].includes(origem)) {
    resultado = temperatura;

} else {
    alert("Unidade inválida!");
}

if (resultado !== undefined) {
    alert(
        "Temperatura original: " + temperatura + " °" + origem +
        "\nTemperatura convertida: " + resultado.toFixed(2) + " °" + destino
    );
}
}

function divisibilidade() {

    let numero = Number(prompt("Digite um número inteiro:"));

if (numero % 3 === 0 && numero % 5 === 0) {
    alert("O número é divisível por 3 e por 5!");
} else {
    alert("O número não é divisível por 3 e por 5 ao mesmo tempo.");
}
}

/* 17. Cálculo de IMC */

function calcularIMC() {

let peso = Number(prompt("Digite seu peso em kg:"));
let altura = Number(prompt("Digite sua altura em metros:"));

let imc = peso / (altura * altura);

if (imc < 18.5) {
    alert("IMC: " + imc.toFixed(2) + "\nClassificação: Abaixo do peso");

} else if (imc < 25) {
    alert("IMC: " + imc.toFixed(2) + "\nClassificação: Peso normal");

} else if (imc < 30) {
    alert("IMC: " + imc.toFixed(2) + "\nClassificação: Sobrepeso");

} else {
    alert("IMC: " + imc.toFixed(2) + "\nClassificação: Obesidade");
}
}

function calculadora() {

let numero1 = Number(prompt("Digite o primeiro número:"));
let numero2 = Number(prompt("Digite o segundo número:"));

let operacao = prompt("Digite a operação (+, -, *, /):");

let resultado;

if (operacao === "+") {
    resultado = numero1 + numero2;

} else if (operacao === "-") {
    resultado = numero1 - numero2;

} else if (operacao === "*") {
    resultado = numero1 * numero2;

} else if (operacao === "/") {

    if (numero2 === 0) {
        alert("Não é possível realizar a divisão por zero!");
    } else {
        resultado = numero1 / numero2;
    }

} else {
    alert("Operação inválida!");
}

if (resultado !== undefined) {
    alert("Resultado: " + resultado);
}
}

/* 19. Tipo de Triângulo */
function tipoTriangulo() {  

let lado1 = Number(prompt("Digite o primeiro lado:"));
let lado2 = Number(prompt("Digite o segundo lado:"));
let lado3 = Number(prompt("Digite o terceiro lado:"));

if (
    lado1 > 0 &&
    lado2 > 0 &&
    lado3 > 0 &&
    lado1 + lado2 > lado3 &&
    lado1 + lado3 > lado2 &&
    lado2 + lado3 > lado1
) {

    if (lado1 === lado2 && lado2 === lado3) {
        alert("Triângulo Equilátero");

    } else if (
        lado1 === lado2 ||
        lado1 === lado3 ||
        lado2 === lado3
    ) {
        alert("Triângulo Isósceles");

    } else {
        alert("Triângulo Escaleno");
    }

} else {
    alert("Os valores informados não formam um triângulo!");
}
}

/* 20. Reajuste Salarial */

function reajusteSalarial() {

let salario = Number(prompt("Digite seu salário atual:"));
let tempo = Number(prompt("Digite seu tempo de serviço em anos:"));

let percentual;

if (salario <= 2000 && tempo >= 5) {
    percentual = 0.15;

} else if (salario <= 2000 && tempo < 5) {
    percentual = 0.10;

} else {
    percentual = 0.05;
}

let aumento = salario * percentual;
let novoSalario = salario + aumento;

alert(
    "Valor do aumento: R$ " + aumento.toFixed(2) +
    "\nNovo salário: R$ " + novoSalario.toFixed(2)
);
}

/* 21. Maior e Menor Número */

function maiorMenorNumero() {

let numero1 = Number(prompt("Digite o primeiro número:"));
let numero2 = Number(prompt("Digite o segundo número:"));
let numero3 = Number(prompt("Digite o terceiro número:"));

if (numero1 === numero2 && numero2 === numero3) {
    alert("Os três números são iguais!");

} else {
    let maior = numero1;
    let menor = numero1;

    if (numero2 > maior) {
        maior = numero2;
    }

    if (numero3 > maior) {
        maior = numero3;
    }

    if (numero2 < menor) {
        menor = numero2;
    }

    if (numero3 < menor) {
        menor = numero3;
    }

    alert("Maior número: " + maior + "\nMenor número: " + menor);
}
}

function consumoCombustível() {

let distancia = Number(prompt("Digite a distância percorrida em km:"));
let litros = Number(prompt("Digite a quantidade de combustível consumido:"));
let preco = Number(prompt("Digite o preço do litro:"));

let consumo = distancia / litros;
let custo = litros * preco;

let classificacao;

if (consumo < 8) {
    classificacao = "Consumo elevado";

} else if (consumo < 12) {
    classificacao = "Consumo moderado";

} else {
    classificacao = "Consumo econômico";
}

alert(
    "Consumo médio: " + consumo.toFixed(2) + " km/l" +
    "\nClassificação: " + classificacao +
    "\nCusto total: R$ " + custo.toFixed(2)
);
}

/* 23. Ano Bissexto */

function anoBissexto() {

let ano = Number(prompt("Digite um ano:"));

if (ano % 400 === 0 || (ano % 4 === 0 && ano % 100 !== 0)) {
    alert("O ano é bissexto!");

} else {
    alert("O ano não é bissexto!");
}
}

/* 24. Compra de Ingressos */

function compraIngressos() {

let idade = Number(prompt("Digite sua idade:"));
let estudante = prompt("Você é estudante? (sim ou não)").toLowerCase();
let quantidade = Number(prompt("Quantos ingressos deseja comprar?"));

let valorInteiro = 40;
let valorUnitario;
let tipo;

if (idade < 18 || idade >= 60 || estudante === "sim") {
    valorUnitario = valorInteiro / 2;
    tipo = "Meia-entrada";

} else {
    valorUnitario = valorInteiro;
    tipo = "Inteira";
}

let total = valorUnitario * quantidade;

alert(
    "Tipo de ingresso: " + tipo +
    "\nValor unitário: R$ " + valorUnitario.toFixed(2) +
    "\nValor total: R$ " + total.toFixed(2)
);
}

/* 25. Pagamento de Horas Extras */

function pagamentoHorasExtras() {

let horas = Number(prompt("Quantas horas trabalhou na semana?"));
let valorHora = Number(prompt("Qual o valor da hora normal?"));
let domingo = prompt("As horas extras foram realizadas em domingo ou feriado? (sim ou não)").toLowerCase();

let horasNormais = Math.min(horas, 40);
let horasExtras = Math.max(horas - 40, 0);

let valorNormais = horasNormais * valorHora;
let valorExtras;

if (domingo === "sim") {
    valorExtras = horasExtras * valorHora * 2;

} else {
    valorExtras = horasExtras * valorHora * 1.5;
}

let total = valorNormais + valorExtras;

alert(
    "Valor das horas normais: R$ " + valorNormais.toFixed(2) +
    "\nValor das horas extras: R$ " + valorExtras.toFixed(2) +
    "\nTotal a receber: R$ " + total.toFixed(2)
);
}

/* 26. Aprovação de Empréstimo */

function aprovacaoEmprestimo() {

let idade = Number(prompt("Digite sua idade:"));
let renda = Number(prompt("Digite sua renda mensal:"));
let emprestimo = Number(prompt("Digite o valor do empréstimo:"));
let parcelas = Number(prompt("Digite a quantidade de parcelas:"));

let valorParcela = emprestimo / parcelas;

if (
    idade >= 18 &&
    idade <= 65 &&
    renda >= 1500 &&
    valorParcela <= renda * 0.30 &&
    parcelas > 0
) {
    alert(
        "Empréstimo aprovado!" +
        "\nValor da parcela: R$ " + valorParcela.toFixed(2)
    );

} else {
    alert(
        "Empréstimo recusado!" +
        "\nValor da parcela: R$ " + valorParcela.toFixed(2)
    );
}
}

/* 27. Estacionamento */

function estacionamento() {

let veiculo = prompt("Digite o veículo (motocicleta, carro ou caminhonete):").toLowerCase();
let horas = Number(prompt("Quantas horas ficou estacionado?"));
let fidelidade = prompt("Possui cartão fidelidade? (sim ou não)").toLowerCase();

let valorHora;

if (veiculo === "motocicleta") {
    valorHora = 4;

} else if (veiculo === "carro") {
    valorHora = 8;

} else if (veiculo === "caminhonete") {
    valorHora = 12;

} else {
    valorHora = 0;
}

if (valorHora === 0 || horas <= 0) {
    alert("Veículo ou quantidade de horas inválidos!");

} else {
    let valorOriginal = valorHora * horas;
    let desconto = 0;

    if (horas >= 5 || fidelidade === "sim") {
        desconto = valorOriginal * 0.10;
    }

    let valorFinal = valorOriginal - desconto;

    alert(
        "Valor original: R$ " + valorOriginal.toFixed(2) +
        "\nDesconto: R$ " + desconto.toFixed(2) +
        "\nValor final: R$ " + valorFinal.toFixed(2)
    );
}
}

/* 28. Classificação de Triângulo por Ângulos */

function classificacaoTrianguloAngulos() {      

let angulo1 = Number(prompt("Digite o primeiro ângulo:"));
let angulo2 = Number(prompt("Digite o segundo ângulo:"));
let angulo3 = Number(prompt("Digite o terceiro ângulo:"));

let soma = angulo1 + angulo2 + angulo3;

if (angulo1 > 0 && angulo2 > 0 && angulo3 > 0 && soma === 180) {

    if (angulo1 === 90 || angulo2 === 90 || angulo3 === 90) {
        alert("Triângulo Retângulo");

    } else if (angulo1 > 90 || angulo2 > 90 || angulo3 > 90) {
        alert("Triângulo Obtusângulo");

    } else {
        alert("Triângulo Acutângulo");
    }

} else {
    alert("Os ângulos não formam um triângulo válido!");
}
}

/* 29. Sistema de Vendas (Desafio) */

function sistemaVendas() {          

let produto = prompt("Digite o nome do produto:");

let valorUnitario = Number(prompt("Digite o valor unitário:"));

let quantidade = Number(prompt("Digite a quantidade comprada:"));

let pagamento = prompt("Forma de pagamento (pix, dinheiro ou cartão):").toLowerCase();

let fidelidade = prompt("Possui cartão fidelidade? (sim ou não)").toLowerCase();

let valorOriginal = valorUnitario * quantidade;

let desconto = 0;
let acrescimo = 0;
let valorFinal;

if (
    valorOriginal >= 500 &&
    (pagamento === "pix" || pagamento === "dinheiro")
) {
    desconto = valorOriginal * 0.15;

} else if (fidelidade === "sim") {
    desconto = valorOriginal * 0.10;

} else if (pagamento === "cartão") {
    acrescimo = valorOriginal * 0.05;
}

valorFinal = valorOriginal - desconto + acrescimo;

alert(
    "Produto: " + produto +
    "\nQuantidade: " + quantidade +
    "\nPagamento: " + pagamento +
    "\nValor original: R$ " + valorOriginal.toFixed(2) +
    "\nDesconto: R$ " + desconto.toFixed(2) +
    "\nAcréscimo: R$ " + acrescimo.toFixed(2) +
    "\nValor final: R$ " + valorFinal.toFixed(2)
);
}

//((valorCompra >= 100) && (valorCompra < 251))


















/*
OPERADORES RELACIONAIS

IGUALDADE        ===
MAIOR             >
MAIOR OU IGUAL    >=
MENOR             <
MENOR OU IGUAL    <=
INDIFERENTE       !==
*/


