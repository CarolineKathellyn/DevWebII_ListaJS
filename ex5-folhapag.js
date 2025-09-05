// Exercício 5: Folha de Pagamento da Rede Hoteleira

const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function calcularFolhaPagamento() {
  console.log('=== FOLHA DE PAGAMENTO - REDE HOTELEIRA ===');
  
  rl.question('Digite o código do funcionário: ', (codigo) => {
    rl.question('Digite o número de horas trabalhadas no mês: ', (horas) => {
      rl.question('Digite o turno (M-Matutino, V-Vespertino, N-Noturno): ', (turno) => {
        rl.question('Digite a categoria (F-Funcionário, G-Gerente): ', (categoria) => {
          rl.question('Digite o valor do salário mínimo: R$ ', (salarioMinimo) => {
            
            // Conversões
            const codigoFunc = parseInt(codigo);
            const horasTrabalhadas = parseInt(horas);
            const turnoFunc = turno.toUpperCase();
            const categoriaFunc = categoria.toUpperCase();
            const salarioMin = parseFloat(salarioMinimo);
            
            // Cálculo do valor da hora trabalhada
            let valorHora = 0;
            
            // Usando switch para categoria e turno
            switch (categoriaFunc) {
              case 'F': // Funcionário
                switch (turnoFunc) {
                  case 'M': // Matutino
                    valorHora = salarioMin * 0.03;
                    break;
                  case 'V': // Vespertino
                    valorHora = salarioMin * 0.03;
                    break;
                  case 'N': // Noturno
                    valorHora = salarioMin * 0.04;
                    break;
                }
                break;
              case 'G': // Gerente
                switch (turnoFunc) {
                  case 'M': // Matutino
                    valorHora = salarioMin * 0.05;
                    break;
                  case 'V': // Vespertino
                    valorHora = salarioMin * 0.05;
                    break;
                  case 'N': // Noturno
                    valorHora = salarioMin * 0.06;
                    break;
                }
                break;
            }
            
            // Cálculo do salário inicial
            const salarioInicial = valorHora * horasTrabalhadas;
            
            // Cálculo do auxílio alimentação
            let auxilioAlimentacao = 0;
            
            if (salarioInicial <= salarioMin) {
              auxilioAlimentacao = salarioMin * 0.20;
            } else if (salarioInicial > salarioMin && salarioInicial <= salarioMin * 2) {
              auxilioAlimentacao = salarioMin * 0.15;
            } else if (salarioInicial > salarioMin * 2 && salarioInicial <= salarioMin * 3) {
              auxilioAlimentacao = salarioMin * 0.05;
            } else {
              auxilioAlimentacao = 0;
            }
            
            // Salário final
            const salarioFinal = salarioInicial + auxilioAlimentacao;
            
            // Saída formatada
            console.log('\n=== RESULTADO FOLHA DE PAGAMENTO ===');
            console.log(`Código do funcionário: ${codigoFunc}`);
            console.log(`Número de horas trabalhadas: ${horasTrabalhadas}`);
            console.log(`Valor da hora trabalhada: R$ ${valorHora.toFixed(2)}`);
            console.log(`Salário inicial: R$ ${salarioInicial.toFixed(2)}`);
            console.log(`Auxílio alimentação: R$ ${auxilioAlimentacao.toFixed(2)}`);
            console.log(`Salário final: R$ ${salarioFinal.toFixed(2)}`);
            
            rl.close();
          });
        });
      });
    });
  });
}

// Executar a função
calcularFolhaPagamento();