import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Button } from '@/components/ui/button.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Trash2, Edit, Eye } from 'lucide-react'
import { publicos } from '../data/publicos.js'

export function Historico({ onCarregarProposta, onFechar }) {
  const [propostas, setPropostas] = useState([])

  useEffect(() => {
    carregarPropostas()
  }, [])

  const carregarPropostas = () => {
    const propostasStorage = JSON.parse(localStorage.getItem('propostas') || '[]')
    setPropostas(propostasStorage.reverse()) // Mais recentes primeiro
  }

  const excluirProposta = (id) => {
    if (confirm('Tem certeza que deseja excluir esta proposta?')) {
      const propostasStorage = JSON.parse(localStorage.getItem('propostas') || '[]')
      const novasPropostas = propostasStorage.filter(p => p.id !== id)
      localStorage.setItem('propostas', JSON.stringify(novasPropostas))
      carregarPropostas()
    }
  }

  const editarProposta = (proposta) => {
    onCarregarProposta(proposta)
    onFechar()
  }

  const formatarData = (dataString) => {
    return new Date(dataString.split('/').reverse().join('-')).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    })
  }

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Histórico de Propostas</CardTitle>
        <Button variant="outline" onClick={onFechar}>
          Fechar
        </Button>
      </CardHeader>
      <CardContent>
        {propostas.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-muted-foreground">Nenhuma proposta salva ainda.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {propostas.map((proposta) => (
              <div key={proposta.id} className="border rounded-lg p-4 hover:bg-gray-50 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-semibold">{proposta.nomeCliente}</h3>
                      <Badge variant="outline">
                        {publicos[proposta.publico]?.nome || proposta.publico}
                      </Badge>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-muted-foreground">
                      <div>
                        <span className="font-medium">Data:</span> {formatarData(proposta.data)}
                      </div>
                      <div>
                        <span className="font-medium">Consumo:</span> {proposta.dados.consumoMedio} kWh
                      </div>
                      <div>
                        <span className="font-medium">Investimento:</span> R$ {parseFloat(proposta.dados.valorInvestimento || 0).toLocaleString('pt-BR')}
                      </div>
                      <div>
                        <span className="font-medium">Público:</span> {publicos[proposta.publico]?.nome}
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2 ml-4">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => editarProposta(proposta)}
                      className="flex items-center gap-1"
                    >
                      <Edit size={14} />
                      Editar
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => excluirProposta(proposta.id)}
                      className="flex items-center gap-1 text-red-600 hover:text-red-700"
                    >
                      <Trash2 size={14} />
                      Excluir
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}

