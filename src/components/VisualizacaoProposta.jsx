import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Separator } from '@/components/ui/separator.jsx'
import { publicos } from '../data/publicos.js'
import { calcularEconomia, calcularPayback, calcularParcelamento } from '../utils/calculos.js'

export function VisualizacaoProposta({ dados, publicoSelecionado }) {
  if (!publicoSelecionado) {
    return (
      <Card>
        <CardContent className="p-8 text-center">
          <p className="text-muted-foreground">Selecione um público-alvo para visualizar a proposta</p>
        </CardContent>
      </Card>
    )
  }

  const publico = publicos[publicoSelecionado]
  const economia = calcularEconomia(dados)
  const payback = calcularPayback(dados)
  const parcelamento = calcularParcelamento(dados)

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl font-bold text-center">
          Proposta de Energia Solar - {publico.nome}
        </CardTitle>
        {dados.nomeCliente && (
          <p className="text-center text-lg text-muted-foreground">
            Para: <span className="font-semibold text-foreground">{dados.nomeCliente}</span>
          </p>
        )}
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Hero Section */}
        <div className="text-center bg-gradient-to-r from-yellow-50 to-orange-50 p-6 rounded-lg border">
          <h2 className="text-2xl font-bold text-yellow-800 mb-2">
            O Sol Paga a Conta
          </h2>
          <p className="text-yellow-700">
            Conforto sem preocupação com conta de luz
          </p>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-green-50 rounded-lg border">
            <p className="text-sm text-green-600 font-medium">Economia Mensal</p>
            <p className="text-xl font-bold text-green-800">R$ {economia.mensal.toFixed(2)}</p>
          </div>
          <div className="text-center p-4 bg-blue-50 rounded-lg border">
            <p className="text-sm text-blue-600 font-medium">Economia Anual</p>
            <p className="text-xl font-bold text-blue-800">R$ {economia.anual.toFixed(2)}</p>
          </div>
          <div className="text-center p-4 bg-purple-50 rounded-lg border">
            <p className="text-sm text-purple-600 font-medium">Payback</p>
            <p className="text-xl font-bold text-purple-800">{payback.toFixed(1)} anos</p>
          </div>
          <div className="text-center p-4 bg-orange-50 rounded-lg border">
            <p className="text-sm text-orange-600 font-medium">Economia 25 anos</p>
            <p className="text-xl font-bold text-orange-800">R$ {economia.vinte_cinco_anos.toFixed(0)}</p>
          </div>
        </div>

        {/* Investimento */}
        <div className="bg-gray-50 p-6 rounded-lg border">
          <h3 className="text-lg font-semibold mb-4">Investimento Inteligente</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Valor Total do Sistema</p>
              <p className="text-2xl font-bold">R$ {parseFloat(dados.valorInvestimento || 0).toLocaleString('pt-BR')}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Parcelamento em 60x</p>
              <p className="text-xl font-semibold">R$ {parcelamento.sessenta_vezes.toFixed(2)}/mês</p>
            </div>
          </div>
        </div>

        {/* Vantagens */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Principais Vantagens</h3>
          <div className="space-y-3">
            {publico.vantagens.map((vantagem, index) => (
              <div key={index} className="flex items-start space-x-3">
                <Badge variant="secondary" className="mt-1">✓</Badge>
                <p className="text-sm">{vantagem}</p>
              </div>
            ))}
          </div>
        </div>

        <Separator />

        {/* Garantias */}
        <div className="bg-blue-50 p-6 rounded-lg border">
          <h3 className="text-lg font-semibold mb-4 text-blue-800">Garantias</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center">
              <p className="font-semibold text-blue-700">25 anos</p>
              <p className="text-sm text-blue-600">Geração Assegurada</p>
            </div>
            <div className="text-center">
              <p className="font-semibold text-blue-700">Tier 1</p>
              <p className="text-sm text-blue-600">Equipamentos Premium</p>
            </div>
            <div className="text-center">
              <p className="font-semibold text-blue-700">1 ano</p>
              <p className="text-sm text-blue-600">Instalação Garantida</p>
            </div>
          </div>
        </div>

        {/* Prova Social */}
        {dados.familiasAtendidas && (
          <div className="text-center bg-green-50 p-6 rounded-lg border">
            <h3 className="text-lg font-semibold mb-2 text-green-800">Confiança Comprovada</h3>
            <p className="text-2xl font-bold text-green-700">{dados.familiasAtendidas}+</p>
            <p className="text-green-600">Famílias já atendidas</p>
          </div>
        )}

        {/* Depoimento */}
        {dados.depoimento && (
          <div className="bg-gray-50 p-6 rounded-lg border italic">
            <p className="text-center">"{dados.depoimento}"</p>
          </div>
        )}

        {/* CTA */}
        <div className="text-center bg-gradient-to-r from-green-50 to-blue-50 p-6 rounded-lg border">
          <h3 className="text-xl font-bold mb-2">Próximo Passo</h3>
          <p className="mb-4">Agende sua visita técnica gratuita</p>
          {dados.linkWhatsapp && (
            <a 
              href={dados.linkWhatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
            >
              Falar no WhatsApp
            </a>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

