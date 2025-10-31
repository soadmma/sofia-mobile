# 🚀 Como Subir o Sofia Mobile para o GitHub

## 📋 Pré-requisitos

- [ ] Conta no GitHub criada
- [ ] Git instalado no Ubuntu
- [ ] Projeto Sofia Mobile funcionando

---

## 🔧 Passo 1: Instalar Git (se necessário)

```bash
# Verificar se o Git está instalado
git --version

# Se não estiver instalado:
sudo apt update
sudo apt install git
```

---

## 👤 Passo 2: Configurar Git

```bash
# Configure seu nome
git config --global user.name "Seu Nome"

# Configure seu email (use o mesmo do GitHub)
git config --global user.email "seu.email@example.com"

# Verificar configuração
git config --list
```

---

## 📁 Passo 3: Criar Repositório no GitHub

### **No navegador:**

1. Acesse: https://github.com
2. Faça login
3. Clique no **"+"** no canto superior direito
4. Selecione **"New repository"**
5. Preencha:
   - **Repository name:** `sofia-mobile`
   - **Description:** `Assistente de voz inteligente com React Native e Google Gemini AI`
   - **Visibility:** Public ou Private (sua escolha)
   - **NÃO** marque "Initialize this repository with a README"
6. Clique em **"Create repository"**

---

## 💻 Passo 4: Inicializar Git no Projeto

```bash
# Navegue até a pasta do projeto
cd /home/cyberforce/Documentos/TAREFAS_TASK\ CYBER/sofia-app

# Inicialize o repositório Git
git init

# Adicione todos os arquivos
git add .

# Faça o primeiro commit
git commit -m "🎉 Primeiro commit - Sofia Mobile App"
```

---

## 🔗 Passo 5: Conectar ao GitHub

```bash
# Adicione o repositório remoto
# Substitua SEU_USUARIO pelo seu nome de usuário do GitHub
git remote add origin https://github.com/SEU_USUARIO/sofia-mobile.git

# Verifique se foi adicionado
git remote -v
```

---

## 📤 Passo 6: Enviar para o GitHub

```bash
# Renomeie a branch para main (padrão do GitHub)
git branch -M main

# Envie os arquivos para o GitHub
git push -u origin main
```

### **Se pedir autenticação:**

O GitHub não aceita mais senha. Você precisa usar um **Personal Access Token**.

#### **Criar Token:**

1. Acesse: https://github.com/settings/tokens
2. Clique em **"Generate new token"** → **"Generate new token (classic)"**
3. Preencha:
   - **Note:** `Sofia Mobile Token`
   - **Expiration:** 90 days (ou No expiration)
   - **Scopes:** Marque `repo` (todas as opções)
4. Clique em **"Generate token"**
5. **COPIE O TOKEN** (você não verá novamente!)

#### **Usar Token:**

```bash
# Quando pedir senha, cole o TOKEN (não a senha da conta)
Username: seu_usuario
Password: cole_o_token_aqui
```

---

## ✅ Passo 7: Verificar no GitHub

1. Acesse: `https://github.com/SEU_USUARIO/sofia-mobile`
2. Você deve ver todos os arquivos!

---

## 🔄 Comandos para Atualizações Futuras

### **Quando fizer mudanças no código:**

```bash
# 1. Adicione as mudanças
git add .

# 2. Faça um commit com mensagem descritiva
git commit -m "✨ Adiciona nova funcionalidade X"

# 3. Envie para o GitHub
git push
```

### **Exemplos de mensagens de commit:**

```bash
git commit -m "🐛 Corrige erro de conexão com backend"
git commit -m "✨ Adiciona histórico de conversas"
git commit -m "📝 Atualiza documentação"
git commit -m "🎨 Melhora interface do usuário"
git commit -m "⚡ Otimiza processamento de áudio"
```

---

## 📝 Passo 8: Atualizar README (Opcional)

Edite o `README.md` e substitua:

```markdown
git clone https://github.com/SEU_USUARIO/sofia-mobile.git
```

Por:

```markdown
git clone https://github.com/seu_usuario_real/sofia-mobile.git
```

Depois:

```bash
git add README.md
git commit -m "📝 Atualiza URL do repositório"
git push
```

---

## 🎯 Estrutura Final no GitHub

```
sofia-mobile/
├── .expo/                      # (ignorado pelo .gitignore)
├── node_modules/               # (ignorado pelo .gitignore)
├── App.js                      # ✅ Enviado
├── package.json                # ✅ Enviado
├── package-lock.json           # ✅ Enviado
├── app.json                    # ✅ Enviado
├── .gitignore                  # ✅ Enviado
├── README.md                   # ✅ Enviado
├── INSTRUCOES_TESTE.md         # ✅ Enviado
├── README_FINAL.md             # ✅ Enviado
├── TESTE_RAPIDO.md             # ✅ Enviado
└── COMO_SUBIR_GITHUB.md        # ✅ Enviado
```

---

## 🔒 Arquivos que NÃO serão enviados

O `.gitignore` já está configurado para ignorar:

- `node_modules/` - Dependências (muito grande)
- `.expo/` - Cache do Expo
- `.DS_Store` - Arquivos do macOS
- `*.log` - Arquivos de log

---

## 🌟 Adicionar Badge ao README (Opcional)

Edite o `README.md` e adicione no topo:

```markdown
![GitHub stars](https://img.shields.io/github/stars/SEU_USUARIO/sofia-mobile?style=social)
![GitHub forks](https://img.shields.io/github/forks/SEU_USUARIO/sofia-mobile?style=social)
![GitHub issues](https://img.shields.io/github/issues/SEU_USUARIO/sofia-mobile)
```

---

## 🐛 Solução de Problemas

### **Erro: "remote origin already exists"**

```bash
# Remova o remote existente
git remote remove origin

# Adicione novamente
git remote add origin https://github.com/SEU_USUARIO/sofia-mobile.git
```

### **Erro: "failed to push some refs"**

```bash
# Puxe as mudanças primeiro
git pull origin main --allow-unrelated-histories

# Depois envie
git push -u origin main
```

### **Erro: "Authentication failed"**

- Certifique-se de usar o **Token**, não a senha
- Gere um novo token se necessário

---

## 📚 Comandos Git Úteis

```bash
# Ver status dos arquivos
git status

# Ver histórico de commits
git log --oneline

# Ver diferenças
git diff

# Desfazer mudanças não commitadas
git checkout -- arquivo.js

# Ver branches
git branch

# Criar nova branch
git checkout -b nova-feature

# Voltar para main
git checkout main
```

---

## ✅ Checklist Final

- [ ] Git instalado e configurado
- [ ] Repositório criado no GitHub
- [ ] Git inicializado no projeto (`git init`)
- [ ] Arquivos adicionados (`git add .`)
- [ ] Primeiro commit feito (`git commit`)
- [ ] Remote adicionado (`git remote add origin`)
- [ ] Código enviado (`git push`)
- [ ] Verificado no GitHub

---

## 🎉 Pronto!

Seu projeto agora está no GitHub! 🚀

**URL do seu repositório:**
```
https://github.com/SEU_USUARIO/sofia-mobile
```

**Para clonar em outro computador:**
```bash
git clone https://github.com/SEU_USUARIO/sofia-mobile.git
cd sofia-mobile
npm install
npx expo start
```

---

**🌟 Não esqueça de dar uma estrela no seu próprio repositório! ⭐**

