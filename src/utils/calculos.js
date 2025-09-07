export function calcularEconomia(dados) {
  const consumo = parseFloat(dados.consumoMedio) || 0
  const tarifa = parseFloat(dados.tarifaEnergia) || 0
  const custoMinimo = parseFloat(dados.custoMinimo) || 0
  const reajuste = parseFloat(dados.reajusteAnual) || 8.5

  const contaAtual = consumo * tarifa
  const economiaBase = contaAtual - custoMinimo
  
  // Economia mensal
  const economiaMensal = Math.max(0, economiaBase)
  
  // Economia anual (considerando reajuste)
  const economiaAnual = economiaMensal * 12
  
  // Economia em 25 anos (com reajuste anual)
  let economiaAcumulada = 0
  let economiaAnualAtual = economiaAnual
  
  for (let ano = 1; ano <= 25; ano++) {
    economiaAcumulada += economiaAnualAtual
    economiaAnualAtual *= (1 + reajuste / 100)
  }

  return {
    mensal: economiaMensal,
    anual: economiaAnual,
    vinte_cinco_anos: economiaAcumulada
  }
}

export function calcularPayback(dados) {
  const valorInvestimento = parseFloat(dados.valorInvestimento) || 0
  const economia = calcularEconomia(dados)
  
  if (economia.anual <= 0) return 0
  
  return valorInvestimento / economia.anual
}

export function calcularParcelamento(dados) {
  const valorInvestimento = parseFloat(dados.valorInvestimento) || 0
  const taxaFinanciamento = parseFloat(dados.taxaJurosFinanciamento) || 1.2
  const taxaCartao = parseFloat(dados.taxaJurosCartao) || 2.5
  
  // Função para calcular parcela com juros compostos
  const calcularParcela = (valor, taxa, parcelas) => {
    const taxaDecimal = taxa / 100
    if (taxaDecimal === 0) return valor / parcelas
    
    const fator = Math.pow(1 + taxaDecimal, parcelas)
    return (valor * taxaDecimal * fator) / (fator - 1)
  }

  return {
    sessenta_vezes: calcularParcela(valorInvestimento, taxaFinanciamento, 60),
    noventa_vezes: calcularParcela(valorInvestimento, taxaFinanciamento, 90),
    cento_vinte_vezes: calcularParcela(valorInvestimento, taxaFinanciamento, 120),
    vinte_quatro_cartao: calcularParcela(valorInvestimento, taxaCartao, 24)
  }
}

export function calcularCO2Evitado(dados) {
  const consumo = parseFloat(dados.consumoMedio) || 0
  const fatorEmissao = 0.0817 // tCO2/MWh (fator médio Brasil)
  
  const co2EvitadoAnual = (consumo * 12 / 1000) * fatorEmissao
  const arvoresEquivalentes = co2EvitadoAnual * 7 // aproximadamente 7 árvores por tCO2
  
  return {
    co2_anual: co2EvitadoAnual,
    arvores: arvoresEquivalentes
  }
}

