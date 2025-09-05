// Exercício 2: Classificação de Faixa Etária

const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function classificarFaixaEtaria() {
  rl.question('Digite a idade: ', (idade) => {
    const idadeNum = parseInt(idade);
    
    let classificacao;
    
    if (idadeNum >= 0 && idadeNum < 15) {
      classificacao = "Criança";
    } else if (idadeNum >= 15 && idadeNum < 30) {
      classificacao = "Jovem";
    } else if (idadeNum >= 30 && idadeNum < 60) {
      classificacao = "Adulto";
    } else if (idadeNum >= 60) {
      classificacao = "Idoso";
    } else {
      classificacao = "Idade inválida";
    }
    
    console.log(`Classificação: ${classificacao}`);
    
    rl.close();
  });
}

// Executar a função
classificarFaixaEtaria();