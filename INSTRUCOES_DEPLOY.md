# Instruções de Deploy no GitHub Pages

## 📋 Pré-requisitos

1. Conta no GitHub
2. Git instalado localmente
3. Node.js e pnpm instalados (opcional, para desenvolvimento local)

## 🚀 Passos para Deploy

### 1. Criar Repositório no GitHub

1. Acesse [GitHub](https://github.com)
2. Clique em "New repository"
3. Nome sugerido: `gerador-propostas`
4. Marque como "Public"
5. Clique em "Create repository"

### 2. Fazer Upload dos Arquivos

**Opção A: Via Interface Web do GitHub**
1. Na página do repositório criado, clique em "uploading an existing file"
2. Arraste todos os arquivos da pasta `gerador-propostas`
3. Adicione uma mensagem de commit: "Initial commit"
4. Clique em "Commit changes"

**Opção B: Via Git (linha de comando)**
```bash
# Na pasta gerador-propostas
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/gerador-propostas.git
git push -u origin main
```

### 3. Configurar GitHub Pages

1. No repositório, vá em "Settings"
2. No menu lateral, clique em "Pages"
3. Em "Source", selecione "GitHub Actions"
4. O workflow já está configurado e será executado automaticamente

### 4. Aguardar o Deploy

1. Vá na aba "Actions" do repositório
2. Aguarde o workflow "Deploy to GitHub Pages" terminar (ícone verde ✅)
3. Após concluído, sua aplicação estará disponível em:
   `https://SEU_USUARIO.github.io/gerador-propostas/`

## 🔧 Configurações Importantes

### Arquivo `vite.config.js`
```javascript
export default defineConfig({
  base: '/gerador-propostas/', // Nome do seu repositório
  // ... outras configurações
})
```

### Workflow GitHub Actions
O arquivo `.github/workflows/deploy.yml` está configurado para:
- Executar a cada push na branch `main`
- Instalar dependências com pnpm
- Fazer build da aplicação
- Fazer deploy automático para GitHub Pages

## 🛠️ Atualizações Futuras

Para atualizar a aplicação:

1. Faça as alterações nos arquivos
2. Commit e push para a branch `main`
3. O GitHub Actions automaticamente fará o novo deploy

## 📱 Testando Localmente

Antes de fazer deploy, teste localmente:

```bash
# Instalar dependências
pnpm install

# Executar em modo desenvolvimento
pnpm run dev

# Fazer build para produção
pnpm run build

# Testar build localmente
pnpm run preview
```

## 🔍 Solução de Problemas

### Build Falha
- Verifique se todos os arquivos foram enviados
- Confirme que o `package.json` está presente
- Verifique os logs na aba "Actions"

### Página não Carrega
- Confirme que o GitHub Pages está ativado
- Verifique se o `base` no `vite.config.js` está correto
- Aguarde alguns minutos para propagação

### Funcionalidades não Funcionam
- Verifique se todos os arquivos de componentes foram enviados
- Confirme que as dependências estão corretas no `package.json`

## 📞 Suporte

Se encontrar problemas:
1. Verifique os logs na aba "Actions"
2. Confirme que todos os arquivos foram enviados
3. Teste localmente antes do deploy

## 🎯 URL Final

Após o deploy bem-sucedido, sua aplicação estará disponível em:
`https://SEU_USUARIO.github.io/gerador-propostas/`

Substitua `SEU_USUARIO` pelo seu nome de usuário do GitHub.

