import { useState } from 'react'
import { PublicoSelector } from './components/PublicoSelector.jsx'
import { PainelControle } from './components/PainelControle.jsx'
import { VisualizacaoProposta } from './components/VisualizacaoProposta.jsx'
import { Historico } from './components/Historico.jsx'
import { Button } from '@/components/ui/button.jsx'
import { Download, Save, History } from 'lucide-react'
import { gerarPDF } from './utils/pdf.js'
import './App.css'

function App() {
  const [publicoSelecionado, setPublicoSelecionado] = useState('')
  const [mostrarHistorico, setMostrarHistorico] = useState(false)
  const [dados, setDados] = useState({
    nomeCliente: '',
    consumoMedio: '',
    tarifaEnergia: '0.75',
    custoMinimo: '30.00',
    valorInvestimento: '',
    taxaJurosFinanciamento: '1.2',
    taxaJurosCartao: '2.5',
    reajusteAnual: '8.5',
    linkWhatsapp: '',
    familiasAtendidas: '',
    depoimento: ''
  })

  const salvarProposta = () => {
    if (!publicoSelecionado) {
      alert('Selecione um público-alvo antes de salvar')
      return
    }

    const proposta = {
      id: Date.now(),
      data: new Date().toLocaleDateString('pt-BR'),
      publico: publicoSelecionado,
      dados: dados,
      nomeCliente: dados.nomeCliente || 'Proposta sem nome'
    }

    const propostas = JSON.parse(localStorage.getItem('propostas') || '[]')
    propostas.push(proposta)
    localStorage.setItem('propostas', JSON.stringify(propostas))
    
    alert('Proposta salva com sucesso!')
  }

  const carregarProposta = (proposta) => {
    setPublicoSelecionado(proposta.publico)
    setDados(proposta.dados)
  }

  const handleGerarPDF = async () => {
    if (!publicoSelecionado) {
      alert('Selecione um público-alvo antes de gerar o PDF')
      return
    }
    
    await gerarPDF(dados, publicoSelecionado)
  }

  if (mostrarHistorico) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 p-4">
        <Historico 
          onCarregarProposta={carregarProposta}
          onFechar={() => setMostrarHistorico(false)}
        />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Gerador de Propostas
          </h1>
          <p className="text-xl text-gray-600">
            Energia Solar Personalizada
          </p>
        </div>

        {/* Seletor de Público */}
        <PublicoSelector 
          publicoSelecionado={publicoSelecionado}
          onPublicoChange={setPublicoSelecionado}
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Painel de Controle */}
          <div>
            <PainelControle 
              dados={dados}
              onDadosChange={setDados}
            />
            
            {/* Botões de Ação */}
            <div className="flex flex-wrap gap-3 justify-center">
              <Button 
                onClick={salvarProposta}
                className="flex items-center gap-2"
                disabled={!publicoSelecionado}
              >
                <Save size={16} />
                Salvar Proposta
              </Button>
              
              <Button 
                onClick={handleGerarPDF}
                variant="outline"
                className="flex items-center gap-2"
                disabled={!publicoSelecionado}
              >
                <Download size={16} />
                Gerar PDF
              </Button>
              
              <Button 
                variant="outline"
                className="flex items-center gap-2"
                onClick={() => setMostrarHistorico(true)}
              >
                <History size={16} />
                Histórico
              </Button>
            </div>
          </div>

          {/* Visualização da Proposta */}
          <div>
            <VisualizacaoProposta 
              dados={dados}
              publicoSelecionado={publicoSelecionado}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default App

