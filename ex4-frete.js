// Exercício 4: Cálculo de Frete da Transportadora

const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function calcularFrete() {
  console.log('=== CÁLCULO DE FRETE ===');
  console.log('Regiões disponíveis:');
  console.log('1 - Sudeste');
  console.log('2 - Sul'); 
  console.log('3 - Centro-oeste');
  console.log('========================');
  
  rl.question('Digite o preço do combustível por litro: R$ ', (combustivel) => {
    rl.question('Digite a distância em quilômetros: ', (distancia) => {
      rl.question('Digite a quantidade de peças: ', (pecas) => {
        rl.question('Digite a região (1-Sudeste, 2-Sul, 3-Centro-oeste): ', (regiao) => {
          rl.question('Deseja rastreamento? (S-Sim, N-Não): ', (rastreamento) => {
            
            // Conversões
            const precoCombustivel = parseFloat(combustivel);
            const distanciaKm = parseInt(distancia);
            const qtdPecas = parseInt(pecas);
            const regiaoNum = parseInt(regiao);
            const temRastreamento = rastreamento.toUpperCase() === 'S';
            
            // Valores por região (Sudeste, Sul, Centro-oeste)
            const valoresPorPeca = [1.20, 1.00, 1.25]; // Índices 0, 1, 2
            const descontos = [0.12, 0.15, 0.08]; // 12%, 15%, 8%
            
            // Taxa de rastreamento
            let taxaRastreamento = 0;
            if (temRastreamento) {
              taxaRastreamento = 200.00;
            }
            
            // Cálculo do frete por peças
            let fretePecas = 0;
            const valorPorPeca = valoresPorPeca[regiaoNum - 1];
            
            if (qtdPecas <= 1000) {
              fretePecas = qtdPecas * valorPorPeca;
            } else {
              // Mil peças com valor normal
              fretePecas = 1000 * valorPorPeca;
              
              // Peças excedentes com desconto
              const pecasExcedentes = qtdPecas - 1000;
              const desconto = descontos[regiaoNum - 1];
              const valorComDesconto = valorPorPeca * (1 - desconto);
              fretePecas += pecasExcedentes * valorComDesconto;
            }
            
            // Cálculo do frete por quilômetro
            const fretePorKm = distanciaKm * precoCombustivel;
            
            // Total do frete
            const totalFrete = taxaRastreamento + fretePecas + fretePorKm;
            
            // Saída formatada
            console.log('\n=== RESULTADO DO FRETE ===');
            console.log(`Taxa do rastreamento: R$ ${taxaRastreamento.toFixed(2)}`);
            console.log(`Valor do frete pelas peças: R$ ${fretePecas.toFixed(2)}`);
            console.log(`Valor do frete por quilômetro: R$ ${fretePorKm.toFixed(2)}`);
            console.log(`Total do frete: R$ ${totalFrete.toFixed(2)}`);
            
            rl.close();
          });
        });
      });
    });
  });
}

// Executar a função
calcularFrete();