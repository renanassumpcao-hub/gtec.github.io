import jsPDF from 'jspdf'
import html2canvas from 'html2canvas'
import { publicos } from '../data/publicos.js'
import { calcularEconomia, calcularPayback, calcularParcelamento } from './calculos.js'

export async function gerarPDF(dados, publicoSelecionado) {
  if (!publicoSelecionado) {
    alert('Selecione um público-alvo antes de gerar o PDF')
    return
  }

  const publico = publicos[publicoSelecionado]
  const economia = calcularEconomia(dados)
  const payback = calcularPayback(dados)
  const parcelamento = calcularParcelamento(dados)

  // Criar um elemento temporário para renderizar o conteúdo
  const tempDiv = document.createElement('div')
  tempDiv.style.width = '210mm'
  tempDiv.style.padding = '20mm'
  tempDiv.style.fontFamily = 'Arial, sans-serif'
  tempDiv.style.backgroundColor = 'white'
  tempDiv.style.position = 'absolute'
  tempDiv.style.left = '-9999px'
  
  tempDiv.innerHTML = `
    <div style="text-align: center; margin-bottom: 30px;">
      <h1 style="color: #1f2937; font-size: 28px; margin-bottom: 10px;">Proposta de Energia Solar</h1>
      <h2 style="color: #6b7280; font-size: 20px; margin-bottom: 20px;">Público: ${publico.nome}</h2>
      ${dados.nomeCliente ? `<p style="font-size: 18px; color: #374151;">Para: <strong>${dados.nomeCliente}</strong></p>` : ''}
    </div>

    <div style="background: linear-gradient(135deg, #fef3c7, #fed7aa); padding: 20px; border-radius: 10px; text-align: center; margin-bottom: 30px;">
      <h2 style="color: #92400e; font-size: 24px; margin-bottom: 10px;">O Sol Paga a Conta</h2>
      <p style="color: #a16207; font-size: 16px;">Conforto sem preocupação com conta de luz</p>
    </div>

    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px; margin-bottom: 30px;">
      <div style="background: #f0fdf4; padding: 15px; border-radius: 8px; text-align: center;">
        <p style="color: #16a34a; font-size: 14px; margin-bottom: 5px;">Economia Mensal</p>
        <p style="color: #15803d; font-size: 20px; font-weight: bold;">R$ ${economia.mensal.toFixed(2)}</p>
      </div>
      <div style="background: #eff6ff; padding: 15px; border-radius: 8px; text-align: center;">
        <p style="color: #2563eb; font-size: 14px; margin-bottom: 5px;">Economia Anual</p>
        <p style="color: #1d4ed8; font-size: 20px; font-weight: bold;">R$ ${economia.anual.toFixed(2)}</p>
      </div>
      <div style="background: #faf5ff; padding: 15px; border-radius: 8px; text-align: center;">
        <p style="color: #9333ea; font-size: 14px; margin-bottom: 5px;">Payback</p>
        <p style="color: #7c3aed; font-size: 20px; font-weight: bold;">${payback.toFixed(1)} anos</p>
      </div>
      <div style="background: #fff7ed; padding: 15px; border-radius: 8px; text-align: center;">
        <p style="color: #ea580c; font-size: 14px; margin-bottom: 5px;">Economia 25 anos</p>
        <p style="color: #dc2626; font-size: 20px; font-weight: bold;">R$ ${economia.vinte_cinco_anos.toFixed(0)}</p>
      </div>
    </div>

    <div style="background: #f9fafb; padding: 20px; border-radius: 8px; margin-bottom: 30px;">
      <h3 style="font-size: 18px; margin-bottom: 15px;">Investimento Inteligente</h3>
      <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px;">
        <div>
          <p style="color: #6b7280; font-size: 14px;">Valor Total do Sistema</p>
          <p style="font-size: 24px; font-weight: bold;">R$ ${parseFloat(dados.valorInvestimento || 0).toLocaleString('pt-BR')}</p>
        </div>
        <div>
          <p style="color: #6b7280; font-size: 14px;">Parcelamento em 60x</p>
          <p style="font-size: 20px; font-weight: bold;">R$ ${parcelamento.sessenta_vezes.toFixed(2)}/mês</p>
        </div>
      </div>
    </div>

    <div style="margin-bottom: 30px;">
      <h3 style="font-size: 18px; margin-bottom: 15px;">Principais Vantagens</h3>
      ${publico.vantagens.map(vantagem => `
        <div style="display: flex; align-items: flex-start; margin-bottom: 10px;">
          <span style="color: #16a34a; font-weight: bold; margin-right: 10px;">✓</span>
          <p style="font-size: 14px; line-height: 1.5;">${vantagem}</p>
        </div>
      `).join('')}
    </div>

    <div style="background: #eff6ff; padding: 20px; border-radius: 8px; margin-bottom: 30px;">
      <h3 style="color: #1e40af; font-size: 18px; margin-bottom: 15px;">Garantias</h3>
      <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; text-align: center;">
        <div>
          <p style="color: #1d4ed8; font-weight: bold;">25 anos</p>
          <p style="color: #2563eb; font-size: 14px;">Geração Assegurada</p>
        </div>
        <div>
          <p style="color: #1d4ed8; font-weight: bold;">Tier 1</p>
          <p style="color: #2563eb; font-size: 14px;">Equipamentos Premium</p>
        </div>
        <div>
          <p style="color: #1d4ed8; font-weight: bold;">1 ano</p>
          <p style="color: #2563eb; font-size: 14px;">Instalação Garantida</p>
        </div>
      </div>
    </div>

    ${dados.familiasAtendidas ? `
      <div style="background: #f0fdf4; padding: 20px; border-radius: 8px; text-align: center; margin-bottom: 30px;">
        <h3 style="color: #15803d; font-size: 18px; margin-bottom: 10px;">Confiança Comprovada</h3>
        <p style="color: #16a34a; font-size: 24px; font-weight: bold;">${dados.familiasAtendidas}+</p>
        <p style="color: #16a34a;">Famílias já atendidas</p>
      </div>
    ` : ''}

    ${dados.depoimento ? `
      <div style="background: #f9fafb; padding: 20px; border-radius: 8px; font-style: italic; text-align: center; margin-bottom: 30px;">
        <p>"${dados.depoimento}"</p>
      </div>
    ` : ''}

    <div style="background: linear-gradient(135deg, #f0fdf4, #eff6ff); padding: 20px; border-radius: 8px; text-align: center;">
      <h3 style="font-size: 20px; margin-bottom: 10px;">Próximo Passo</h3>
      <p style="margin-bottom: 15px;">Agende sua visita técnica gratuita</p>
      ${dados.linkWhatsapp ? `<p style="color: #16a34a; font-weight: bold;">WhatsApp: ${dados.linkWhatsapp}</p>` : ''}
    </div>
  `

  document.body.appendChild(tempDiv)

  try {
    const canvas = await html2canvas(tempDiv, {
      scale: 2,
      useCORS: true,
      allowTaint: true,
      backgroundColor: '#ffffff'
    })

    const imgData = canvas.toDataURL('image/png')
    const pdf = new jsPDF('p', 'mm', 'a4')
    
    const imgWidth = 210
    const pageHeight = 295
    const imgHeight = (canvas.height * imgWidth) / canvas.width
    let heightLeft = imgHeight

    let position = 0

    pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight)
    heightLeft -= pageHeight

    while (heightLeft >= 0) {
      position = heightLeft - imgHeight
      pdf.addPage()
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight)
      heightLeft -= pageHeight
    }

    const nomeArquivo = `proposta-${dados.nomeCliente || 'cliente'}-${new Date().toISOString().split('T')[0]}.pdf`
    pdf.save(nomeArquivo)

  } catch (error) {
    console.error('Erro ao gerar PDF:', error)
    alert('Erro ao gerar PDF. Tente novamente.')
  } finally {
    document.body.removeChild(tempDiv)
  }
}

