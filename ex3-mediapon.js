// Exercício 3: Cálculo de Média Ponderada

const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function calcularMediaPonderada() {
  console.log('=== CÁLCULO DE MÉDIA PONDERADA ===');
  console.log('Atividades Avaliativas - Peso 1');
  console.log('Avaliação Teórica - Peso 2');
  console.log('Avaliação Prática - Peso 7');
  console.log('=====================================');
  
  rl.question('Digite a nota das Atividades Avaliativas (peso 1): ', (nota1) => {
    rl.question('Digite a nota da Avaliação Teórica (peso 2): ', (nota2) => {
      rl.question('Digite a nota da Avaliação Prática (peso 7): ', (nota3) => {
        
        // Conversão para float
        const notaAtividades = parseFloat(nota1);
        const notaTeorica = parseFloat(nota2);
        const notaPratica = parseFloat(nota3);
        
        // Pesos
        const peso1 = 1;
        const peso2 = 2;
        const peso3 = 7;
        
        // Cálculo da média ponderada
        const mediaPonderada = ((peso1 * notaAtividades) + (peso2 * notaTeorica) + (peso3 * notaPratica)) / (peso1 + peso2 + peso3);
        
        // Classificação da média
        let situacao;
        
        if (mediaPonderada >= 0 && mediaPonderada < 4.0) {
          situacao = "Reprovado";
        } else if (mediaPonderada >= 4.0 && mediaPonderada < 7.0) {
          situacao = "Prova Final";
        } else if (mediaPonderada >= 7.0 && mediaPonderada <= 10.0) {
          situacao = "Aprovado";
        }
        
        // Saída formatada
        console.log(`\nA média ponderada é: ${mediaPonderada.toFixed(1)}`);
        console.log(`Situação do aluno: ${situacao}`);
        
        rl.close();
      });
    });
  });
}

// Executar a função
calcularMediaPonderada();