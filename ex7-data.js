// Exercício 7: Converter Data para Extenso

const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function converterDataParaExtenso() {
  console.log('=== CONVERSOR DE DATA ===');
  
  rl.question('Digite uma data no formato dd/mm/aaaa: ', (dataInput) => {
    
    // Usar split para quebrar a string
    const partesData = dataInput.split('/');
    
    if (partesData.length !== 3) {
      console.log('Formato de data inválido! Use dd/mm/aaaa');
      rl.close();
      return;
    }
    
    const dia = partesData[0];
    const mes = parseInt(partesData[1]);
    const ano = partesData[2];
    
    // Array com os nomes dos meses
    const meses = [
      '', // Índice 0 vazio para facilitar
      'janeiro', 'fevereiro', 'março', 'abril',
      'maio', 'junho', 'julho', 'agosto',
      'setembro', 'outubro', 'novembro', 'dezembro'
    ];
    
    // Validar mês
    if (mes < 1 || mes > 12) {
      console.log('Mês inválido!');
      rl.close();
      return;
    }
    
    const nomeMes = meses[mes];
    
    // Saída formatada
    console.log(`${dia} de ${nomeMes} de ${ano}`);
    
    rl.close();
  });
}

// Executar a função
converterDataParaExtenso();