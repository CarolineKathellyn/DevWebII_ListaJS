// Exercício 6: Calculadora de Soma e Subtração

const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Função para efetuar o cálculo
function calculo(num1, num2, operacao) {
  if (operacao === 'soma') {
    return num1 + num2;
  } else if (operacao === 'subtracao') {
    return num1 - num2;
  } else {
    return null; // Operação inválida
  }
}

function executarCalculadora() {
  console.log('=== CALCULADORA ARITMÉTICA ===');
  
  rl.question('Digite o primeiro número: ', (numero1) => {
    rl.question('Digite a operação (soma ou subtracao): ', (operacao) => {
      rl.question('Digite o segundo número: ', (numero2) => {
        
        // Conversões
        const num1 = parseFloat(numero1);
        const num2 = parseFloat(numero2);
        const op = operacao.toLowerCase().trim();
        
        // Chamada da função de cálculo
        const resultado = calculo(num1, num2, op);
        
        if (resultado !== null) {
          console.log(`O resultado é: ${resultado}.`);
        } else {
          console.log('Operação inválida! Use "soma" ou "subtracao".');
        }
        
        rl.close();
      });
    });
  });
}

// Executar a calculadora
executarCalculadora();