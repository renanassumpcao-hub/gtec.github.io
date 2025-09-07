import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent } from '@/components/ui/card.jsx'
import { publicos } from '../data/publicos.js'

export function PublicoSelector({ publicoSelecionado, onPublicoChange }) {
  return (
    <Card className="mb-6">
      <CardContent className="p-6">
        <h2 className="text-xl font-semibold mb-4 text-center">Selecione o Público-Alvo</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-3">
          {Object.entries(publicos).map(([key, publico]) => (
            <Button
              key={key}
              variant={publicoSelecionado === key ? "default" : "outline"}
              onClick={() => onPublicoChange(key)}
              className="h-auto py-3 px-4 text-sm font-medium transition-all duration-200 hover:scale-105"
            >
              {publico.nome}
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

