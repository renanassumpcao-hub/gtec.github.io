# Gerador de Propostas - Energia Solar

Um gerador de propostas interativo e personalizado para empresas de energia solar, desenvolvido em React com interface moderna e responsiva.

## 🚀 Funcionalidades

- **Seleção de Público-Alvo**: 5 tipos diferentes (Rural, Residencial, Empresarial, Empresarial Aluguel, Aluguel)
- **Painel de Controle Completo**: Configuração de todos os parâmetros da proposta
- **Cálculos Automáticos**: Economia mensal/anual, payback, parcelamentos
- **Histórico de Propostas**: Salvar, editar e gerenciar propostas anteriores
- **Geração de PDF**: Exportar propostas em formato PDF profissional
- **Layout Responsivo**: Funciona perfeitamente em desktop e mobile
- **Armazenamento Local**: Dados salvos no navegador do usuário

## 🎯 Públicos-Alvo Suportados

1. **Rural**: Focado em propriedades rurais e agronegócio
2. **Residencial**: Para residências e casas
3. **Empresarial**: Empresas e comércios
4. **Empresarial Aluguel**: Empresas em imóveis alugados
5. **Aluguel**: Imóveis residenciais alugados

Cada público possui vantagens e objeções específicas baseadas nos anexos fornecidos.

## 💡 Características Técnicas

- **Framework**: React 19 + Vite
- **Estilização**: Tailwind CSS + shadcn/ui
- **Ícones**: Lucide React
- **PDF**: jsPDF + html2canvas
- **Armazenamento**: localStorage
- **Deploy**: GitHub Pages

## 🛠️ Como Usar

### Desenvolvimento Local

1. Clone o repositório
2. Instale as dependências: `pnpm install`
3. Execute o servidor de desenvolvimento: `pnpm run dev`
4. Acesse `http://localhost:5173`

### Deploy para GitHub Pages

1. Faça push para a branch `main`
2. O GitHub Actions automaticamente fará o build e deploy
3. A aplicação estará disponível em `https://[seu-usuario].github.io/gerador-propostas/`

## 📋 Como Criar uma Proposta

1. **Selecione o Público-Alvo**: Clique em um dos 5 botões de público
2. **Preencha os Dados**: Complete o painel de controle com as informações do cliente
3. **Visualize a Proposta**: A proposta é gerada automaticamente no lado direito
4. **Salve ou Exporte**: Use os botões para salvar no histórico ou gerar PDF

## 🎨 Personalização

O sistema segue as diretrizes de copy e design dos anexos fornecidos:

- **FUSÃO COPY**: Técnicas de copywriting persuasivo
- **Base do Gerador**: Estrutura e campos obrigatórios
- **Vantagens e Objeções**: Específicas para cada público-alvo

## 📱 Responsividade

- Layout adaptativo para desktop, tablet e mobile
- Interface touch-friendly
- Componentes otimizados para diferentes tamanhos de tela

## 🔧 Configurações

### Campos do Painel de Controle

- Nome do Cliente
- Consumo Médio (kWh)
- Tarifa de Energia (R$/kWh)
- Custo Mínimo (R$)
- Valor do Investimento (R$)
- Taxa de Juros Financiamento (% a.m.)
- Taxa de Juros Cartão (% a.m.)
- Reajuste Anual (%)
- Link WhatsApp
- Famílias Atendidas
- Depoimento de Cliente

### Cálculos Automáticos

- Economia Mensal e Anual
- Payback do Investimento
- Economia em 25 anos (com reajuste)
- Parcelamentos (60x, 90x, 120x, 24x cartão)

## 📄 Licença

Este projeto foi desenvolvido especificamente para empresas de energia solar e pode ser customizado conforme necessário.

## 🤝 Suporte

Para dúvidas ou customizações, entre em contato através do repositório GitHub.

