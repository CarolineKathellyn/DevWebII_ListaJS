// Exercício 1: Calculadora de Índice de Massa Corporal (IMC)

const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function calcularIMC() {
  rl.question('Digite o nome da pessoa: ', (nome) => {
    rl.question('Digite a altura em centímetros: ', (alturaCm) => {
      rl.question('Digite o peso em quilos: ', (peso) => {
        
        // Conversão para float
        const alturaEmCm = parseFloat(alturaCm);
        const pesoEmKg = parseFloat(peso);
        
        // Conversão da altura para metros
        const alturaEmMetros = alturaEmCm / 100;
        
        // Cálculo do IMC
        const imc = pesoEmKg / (alturaEmMetros * alturaEmMetros);
        
        // Classificação do IMC
        let classificacao;
        
        if (imc < 16) {
          classificacao = "Baixo peso muito grave";
        } else if (imc >= 16 && imc <= 16.99) {
          classificacao = "Baixo peso grave";
        } else if (imc >= 17 && imc <= 18.49) {
          classificacao = "Baixo peso";
        } else if (imc >= 18.50 && imc <= 24.99) {
          classificacao = "Peso normal";
        } else if (imc >= 25 && imc <= 29.99) {
          classificacao = "Sobrepeso";
        } else if (imc >= 30 && imc <= 34.99) {
          classificacao = "Obesidade grau I";
        } else if (imc >= 35 && imc <= 39.99) {
          classificacao = "Obesidade grau II";
        } else {
          classificacao = "Obesidade grau III";
        }
        
        // Saída formatada
        console.log(`${nome} possui índice de massa corporal igual a ${imc.toFixed(2)}, sendo classificado como: ${classificacao}.`);
        
        rl.close();
      });
    });
  });
}

// Executar a função
calcularIMC();