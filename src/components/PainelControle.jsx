import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Label } from '@/components/ui/label.jsx'
import { Textarea } from '@/components/ui/textarea.jsx'

export function PainelControle({ dados, onDadosChange }) {
  const handleInputChange = (field, value) => {
    onDadosChange({
      ...dados,
      [field]: value
    })
  }

  return (
    <Card className="mb-6">
      <CardHeader>
        <CardTitle className="text-xl font-semibold">Painel de Controle</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Dados do Cliente */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="nomeCliente">Nome do Cliente</Label>
            <Input
              id="nomeCliente"
              value={dados.nomeCliente}
              onChange={(e) => handleInputChange('nomeCliente', e.target.value)}
              placeholder="Digite o nome do cliente"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="consumoMedio">Consumo Médio (kWh)</Label>
            <Input
              id="consumoMedio"
              type="number"
              value={dados.consumoMedio}
              onChange={(e) => handleInputChange('consumoMedio', e.target.value)}
              placeholder="Ex: 500"
            />
          </div>
        </div>

        {/* Dados Financeiros */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label htmlFor="tarifaEnergia">Tarifa de Energia (R$/kWh)</Label>
            <Input
              id="tarifaEnergia"
              type="number"
              step="0.01"
              value={dados.tarifaEnergia}
              onChange={(e) => handleInputChange('tarifaEnergia', e.target.value)}
              placeholder="Ex: 0.75"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="custoMinimo">Custo Mínimo (R$)</Label>
            <Input
              id="custoMinimo"
              type="number"
              step="0.01"
              value={dados.custoMinimo}
              onChange={(e) => handleInputChange('custoMinimo', e.target.value)}
              placeholder="Ex: 30.00"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="valorInvestimento">Valor do Investimento (R$)</Label>
            <Input
              id="valorInvestimento"
              type="number"
              step="0.01"
              value={dados.valorInvestimento}
              onChange={(e) => handleInputChange('valorInvestimento', e.target.value)}
              placeholder="Ex: 25000.00"
            />
          </div>
        </div>

        {/* Taxas */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label htmlFor="taxaJurosFinanciamento">Taxa Juros Financiamento (% a.m.)</Label>
            <Input
              id="taxaJurosFinanciamento"
              type="number"
              step="0.01"
              value={dados.taxaJurosFinanciamento}
              onChange={(e) => handleInputChange('taxaJurosFinanciamento', e.target.value)}
              placeholder="Ex: 1.2"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="taxaJurosCartao">Taxa Juros Cartão (% a.m.)</Label>
            <Input
              id="taxaJurosCartao"
              type="number"
              step="0.01"
              value={dados.taxaJurosCartao}
              onChange={(e) => handleInputChange('taxaJurosCartao', e.target.value)}
              placeholder="Ex: 2.5"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="reajusteAnual">Reajuste Anual (%)</Label>
            <Input
              id="reajusteAnual"
              type="number"
              step="0.01"
              value={dados.reajusteAnual}
              onChange={(e) => handleInputChange('reajusteAnual', e.target.value)}
              placeholder="Ex: 8.5"
            />
          </div>
        </div>

        {/* Dados da Empresa */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="linkWhatsapp">Link WhatsApp</Label>
            <Input
              id="linkWhatsapp"
              value={dados.linkWhatsapp}
              onChange={(e) => handleInputChange('linkWhatsapp', e.target.value)}
              placeholder="https://wa.me/5511999999999"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="familiasAtendidas">Famílias Atendidas</Label>
            <Input
              id="familiasAtendidas"
              type="number"
              value={dados.familiasAtendidas}
              onChange={(e) => handleInputChange('familiasAtendidas', e.target.value)}
              placeholder="Ex: 150"
            />
          </div>
        </div>

        {/* Depoimento */}
        <div className="space-y-2">
          <Label htmlFor="depoimento">Depoimento de Cliente</Label>
          <Textarea
            id="depoimento"
            value={dados.depoimento}
            onChange={(e) => handleInputChange('depoimento', e.target.value)}
            placeholder="Digite um depoimento de cliente satisfeito..."
            rows={3}
          />
        </div>
      </CardContent>
    </Card>
  )
}

