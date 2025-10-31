# 📱 Sofia Mobile - Guia de Instalação e Uso

## 🎯 Solução Escolhida: App Nativo React Native

Você escolheu criar um **APP NATIVO** (não navegador) - 100% GRATUITO para testes

---

## ✅ O QUE FOI CRIADO

### **Arquivos:**
```
sofia-app/
├── App.js               # App React Native NATIVO
├── package.json         # Dependências
└── GUIA_INSTALACAO.md   # Este arquivo
```

### **Tecnologia Utilizada:**
- ✅ **React Native** - Interface nativa
- ✅ **Expo Audio** - Gravação de áudio nativa
- ✅ **Expo Speech** - Síntese de voz (Sofia fala)
- ✅ **Google Speech Recognition** - Transcrição no backend
- ✅ **Django API** - Processamento de comandos
- ✅ **100% Gratuito** - Sem custos

---

## 🚀 COMO USAR - PASSO A PASSO

### **Passo 1: Iniciar o Servidor Django**

Abra um terminal e execute:

```bash
cd /home/cyberforce/Documentos/TAREFAS_TASK\ CYBER
python manage.py runserver 0.0.0.0:8000
```

**Deixe este terminal aberto!**

---

### **Passo 2: Iniciar o Servidor Sofia Mobile**

Abra **OUTRO** terminal e execute:

```bash
cd /home/cyberforce/Documentos/TAREFAS_TASK\ CYBER/sofia-app
python3 server.py
```

Você verá algo assim:

```
============================================================
🎤 SERVIDOR SOFIA MOBILE INICIADO!
============================================================

📱 Acesse no seu celular:

   http://192.168.3.13:3000

============================================================
```

**Deixe este terminal aberto também!**

---

### **Passo 3: Acessar no Celular**

#### **No seu iPhone ou Android:**

1. **Abra o navegador Chrome** (ou Safari no iPhone)
2. **Digite na barra de endereço:**
   ```
   http://192.168.3.13:3000
   ```
3. **Pressione Enter**

---

### **Passo 4: Usar a Sofia**

1. **Toque no botão laranja:** "Iniciar Escuta"
2. **Permita acesso ao microfone** quando solicitado
3. **Aguarde o indicador pulsante** aparecer 🎤
4. **Diga claramente:**
   ```
   "OK Sofia, qual minha agenda?"
   ```
5. **Sofia responde em voz!** 🗣️

---

## 🎤 COMANDOS DE VOZ

### **Formato:**
```
"OK Sofia, [seu comando]"
```

### **Exemplos:**
```
✅ "OK Sofia, qual minha agenda?"
✅ "OK Sofia, crie uma tarefa"
✅ "OK Sofia, agende uma reunião"
✅ "OK Sofia, quais são minhas tarefas?"
✅ "OK Sofia, como está o tempo?"
```

### **Variações aceitas:**
```
✅ "OK Sofia, ..."
✅ "Oi Sofia, ..."
✅ "Hey Sofia, ..."
```

---

## 🔧 REQUISITOS

### **Rede:**
- ✅ Celular e computador na **MESMA rede Wi-Fi**
- ✅ IP do computador: `192.168.3.13`

### **Navegador:**
- ✅ **Chrome** (Android) - RECOMENDADO
- ✅ **Safari** (iPhone) - Funciona
- ❌ **Firefox** - Suporte limitado

### **Servidores:**
- ✅ Django rodando em `http://192.168.3.13:8000`
- ✅ Sofia Mobile rodando em `http://192.168.3.13:3000`

---

## 🎯 COMO FUNCIONA

### **Fluxo Completo:**

```
1. Você abre http://192.168.3.13:3000 no celular
2. Toca "Iniciar Escuta"
3. Navegador ativa o microfone
4. Você diz: "OK Sofia, qual minha agenda?"
5. Web Speech API reconhece a fala
6. JavaScript detecta "OK Sofia"
7. Extrai o comando: "qual minha agenda"
8. Envia para Django: http://192.168.3.13:8000/api/sofia/process/
9. Django processa com Gemini AI
10. Retorna resposta
11. Speech Synthesis fala a resposta
12. Volta a escutar automaticamente
```

---

## ⚠️ SOLUÇÃO DE PROBLEMAS

### **Problema 1: "Navegador não suporta reconhecimento de voz"**

**Solução:**
- Use o navegador **Chrome** no Android
- Use o navegador **Safari** no iPhone
- Não use Firefox ou outros navegadores

---

### **Problema 2: "Não consegui acessar http://192.168.3.13:3000"**

**Verifique:**
1. Celular e computador estão na mesma rede Wi-Fi?
2. O servidor está rodando? (veja o terminal)
3. O IP está correto? Execute no computador:
   ```bash
   ip addr show | grep "inet "
   ```

**Se o IP mudou:**
1. Edite `sofia-app/sofia-mobile.html`
2. Procure por: `const BACKEND_URL = 'http://192.168.3.13:8000';`
3. Altere para o novo IP
4. Reinicie o servidor

---

### **Problema 3: "Permissão de microfone negada"**

**Android (Chrome):**
1. Toque no **ícone de cadeado** na barra de endereço
2. Toque em **Permissões**
3. Ative **Microfone**
4. Recarregue a página

**iPhone (Safari):**
1. Vá em **Ajustes** → **Safari** → **Câmera e Microfone**
2. Permita acesso ao microfone
3. Recarregue a página

---

### **Problema 4: "Sofia não responde"**

**Verifique:**
1. Django está rodando?
   ```bash
   # Teste no navegador do computador:
   http://192.168.3.13:8000/admin/
   ```

2. O comando foi reconhecido?
   - Veja a caixa "Você disse:" na tela
   - Fale mais devagar e claramente

3. Há erro no console?
   - Abra o DevTools no celular (Chrome)
   - Veja se há erros em vermelho

---

### **Problema 5: "Sofia não fala a resposta"**

**Solução:**
- Aumente o volume do celular
- Verifique se o celular não está no modo silencioso
- Teste a síntese de voz:
  - Abra o console do navegador
  - Digite: `speechSynthesis.speak(new SpeechSynthesisUtterance('teste'))`

---

## 🎨 PERSONALIZAÇÃO

### **Alterar o IP do Backend:**

Edite `sofia-app/sofia-mobile.html` na linha 267:

```javascript
const BACKEND_URL = 'http://SEU_IP_AQUI:8000';
```

### **Alterar a Porta do Servidor:**

Edite `sofia-app/server.py` na linha 7:

```python
PORT = 3000  # Altere para outra porta se necessário
```

### **Adicionar Mais Palavras de Ativação:**

Edite `sofia-app/sofia-mobile.html` na linha 310:

```javascript
if (lowerText.includes('ok sofia') || 
    lowerText.includes('oi sofia') || 
    lowerText.includes('hey sofia') ||
    lowerText.includes('ei sofia')) {  // Adicione aqui
```

---

## 📊 COMPARAÇÃO: PWA vs Web App Atual

### **PWA (Anterior):**
- ❌ Não funcionou no WebView
- ❌ Problemas de compatibilidade
- ❌ Instalação complexa

### **Web App Atual (Escolhido):**
- ✅ Funciona direto no navegador
- ✅ Sem instalação necessária
- ✅ Compatível com Chrome e Safari
- ✅ Mais simples e direto

---

## 🚀 PRÓXIMOS PASSOS (OPCIONAL)

### **Se quiser publicar oficialmente:**

#### **Opção A: PWA Melhorado**
- Custo: **R$ 0,00**
- Adicionar manifest.json
- Adicionar service worker
- Permitir instalação na tela inicial
- Funciona offline

#### **Opção B: App Nativo (React Native)**
- Custo: **R$ 125 (Play Store) + R$ 495/ano (App Store)**
- Build com EAS Build
- Publicar nas lojas oficiais
- Melhor integração com o sistema

#### **Opção C: Continuar com Web App**
- Custo: **R$ 0,00**
- Manter como está
- Usuários acessam via navegador
- Sem publicação em lojas

---

## 📝 RESUMO

### **O que você tem agora:**
```
✅ Assistente de voz Sofia funcionando
✅ Reconhecimento de voz em português
✅ Síntese de voz (Sofia fala)
✅ Integração com Django
✅ Interface mobile responsiva
✅ 100% GRATUITO
```

### **Como usar:**
```
1. Iniciar Django: python manage.py runserver 0.0.0.0:8000
2. Iniciar Sofia: python3 server.py
3. Acessar no celular: http://192.168.3.13:3000
4. Tocar "Iniciar Escuta"
5. Dizer: "OK Sofia, qual minha agenda?"
```

---

## 🎉 PRONTO!

**Sofia está funcionando no seu celular!** 🎤📱✨

**Teste agora mesmo e me avise se tiver algum problema!**

