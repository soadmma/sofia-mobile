# 🚀 INSTRUÇÕES PARA SUBIR NO GITHUB

## ⚠️ IMPORTANTE

O GitHub **NÃO aceita mais senhas** para autenticação via linha de comando.

Você precisa usar um **Personal Access Token** (Token de Acesso Pessoal).

---

## 📝 PASSO A PASSO COMPLETO

### **1. Criar Personal Access Token**

#### **No navegador:**

1. Acesse: https://github.com/settings/tokens
2. Faça login com:
   - **Usuário:** `soadmma`
   - **Senha:** `Pass6162@`

3. Clique em **"Generate new token"**
4. Selecione **"Generate new token (classic)"**

5. Preencha:
   - **Note:** `Sofia Mobile Token`
   - **Expiration:** `No expiration` (ou 90 days)
   - **Select scopes:** Marque **`repo`** (todas as sub-opções)

6. Role até o final e clique em **"Generate token"**

7. **COPIE O TOKEN!** (Exemplo: `ghp_xxxxxxxxxxxxxxxxxxxx`)
   - ⚠️ **IMPORTANTE:** Você só verá o token UMA VEZ!
   - Salve em um lugar seguro

---

### **2. Criar Repositório no GitHub**

#### **No navegador:**

1. Acesse: https://github.com/new
2. Preencha:
   - **Repository name:** `sofia-mobile`
   - **Description:** `🎤 Assistente de voz inteligente com React Native e Google Gemini AI`
   - **Visibility:** Public (ou Private se preferir)
   - **NÃO** marque "Initialize this repository with a README"

3. Clique em **"Create repository"**

---

### **3. Enviar Código para o GitHub**

#### **No terminal:**

```bash
# 1. Navegue até a pasta do projeto
cd /home/cyberforce/Documentos/TAREFAS_TASK\ CYBER/sofia-app

# 2. Adicione o remote (se ainda não adicionou)
git remote add origin https://github.com/soadmma/sofia-mobile.git

# 3. Renomeie a branch para main
git branch -M main

# 4. Faça o push
git push -u origin main
```

#### **Quando pedir credenciais:**

```
Username for 'https://github.com': soadmma
Password for 'https://soadmma@github.com': COLE_O_TOKEN_AQUI
```

⚠️ **IMPORTANTE:** No campo "Password", cole o **TOKEN** (não a senha `Pass6162@`)

---

## 🎯 ALTERNATIVA: Usar Token na URL

Se preferir, pode incluir o token diretamente na URL:

```bash
# Remova o remote atual (se existir)
git remote remove origin

# Adicione com o token na URL
git remote add origin https://SEU_TOKEN@github.com/soadmma/sofia-mobile.git

# Faça o push
git push -u origin main
```

**Substitua `SEU_TOKEN` pelo token que você copiou.**

Exemplo:
```bash
git remote add origin https://ghp_xxxxxxxxxxxxxxxxxxxx@github.com/soadmma/sofia-mobile.git
```

---

## ✅ VERIFICAR SE DEU CERTO

1. Acesse: https://github.com/soadmma/sofia-mobile
2. Você deve ver todos os arquivos do projeto!

---

## 📋 RESUMO DOS COMANDOS

```bash
# Já executado:
cd sofia-app
git init
git config user.name "soadmma"
git config user.email "soadmma@users.noreply.github.com"
git add .
git commit -m "🎉 Primeiro commit - Sofia Mobile App"

# Falta executar:
git remote add origin https://github.com/soadmma/sofia-mobile.git
git branch -M main
git push -u origin main
# (Quando pedir senha, use o TOKEN)
```

---

## 🔄 PARA FUTURAS ATUALIZAÇÕES

Depois que o repositório estiver criado, para enviar novas mudanças:

```bash
# 1. Adicione as mudanças
git add .

# 2. Faça um commit
git commit -m "✨ Descrição da mudança"

# 3. Envie para o GitHub
git push
```

---

## 🐛 SOLUÇÃO DE PROBLEMAS

### **Erro: "remote origin already exists"**

```bash
git remote remove origin
git remote add origin https://github.com/soadmma/sofia-mobile.git
```

### **Erro: "Authentication failed"**

- Certifique-se de usar o **TOKEN**, não a senha
- Verifique se o token tem permissão `repo`
- Gere um novo token se necessário

### **Erro: "repository not found"**

- Certifique-se de que criou o repositório no GitHub
- Verifique se o nome está correto: `sofia-mobile`
- Acesse: https://github.com/new para criar

---

## 📞 PRECISA DE AJUDA?

### **Opção 1: Criar Token e Fazer Push Manual**

1. Crie o token: https://github.com/settings/tokens
2. Crie o repositório: https://github.com/new
3. Execute os comandos acima

### **Opção 2: Usar GitHub Desktop**

1. Baixe: https://desktop.github.com/
2. Faça login
3. Arraste a pasta `sofia-app` para o GitHub Desktop
4. Clique em "Publish repository"

### **Opção 3: Usar GitHub CLI**

```bash
# Instalar GitHub CLI
sudo apt install gh

# Fazer login
gh auth login

# Criar repositório e fazer push
gh repo create sofia-mobile --public --source=. --push
```

---

## 🎉 DEPOIS DE SUBIR

Seu repositório estará em:
```
https://github.com/soadmma/sofia-mobile
```

Você poderá:
- ✅ Compartilhar o link
- ✅ Clonar em outros computadores
- ✅ Colaborar com outras pessoas
- ✅ Fazer backup do código
- ✅ Acompanhar mudanças

---

**🚀 Boa sorte! Qualquer dúvida, me avise!**

