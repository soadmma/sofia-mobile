# 🚀 INSTRUÇÕES PARA TESTAR - SOFIA MOBILE

## ✅ PREPARAÇÃO COMPLETA

### **1. Dependências Instaladas:**
```
✅ SpeechRecognition-3.14.3
✅ pydub-0.25.1
```

### **2. Expo Reiniciado:**
```
✅ Cache limpo (--clear)
✅ QR Code disponível
```

---

## 📱 AGORA FAÇA ISSO NO CELULAR

### **PASSO 1: Feche o app completamente**

**iPhone:**
1. Deslize para cima e pause no meio da tela
2. Deslize o app Expo Go para cima para fechar
3. Abra o Expo Go novamente

**Android:**
1. Toque no botão de apps recentes (quadrado)
2. Deslize o Expo Go para fechar
3. Abra o Expo Go novamente

### **PASSO 2: Escaneie o QR Code novamente**

- O QR Code está no terminal acima ⬆️
- Escaneie com o Expo Go

### **PASSO 3: Aguarde o app carregar**

Você deve ver:
```
🎤 Sofia
Assistente de Voz Inteligente

[Botão laranja: Gravar Comando]
```

### **PASSO 4: Teste a gravação**

1. **Toque** no botão "Gravar Comando"
2. **Permita** acesso ao microfone (se solicitar)
3. **Fale claramente:** "Qual minha agenda?"
4. **Toque novamente** para parar
5. **Aguarde** o processamento

---

## 🎯 O QUE DEVE ACONTECER

### **Durante a gravação:**
```
🎤 Indicador pulsante aparece
📊 Status: "Gravando... Fale agora!"
```

### **Após parar:**
```
⏳ Status: "Processando..."
📤 Áudio enviado para Django
```

### **Resposta:**
```
✅ Texto reconhecido: "qual minha agenda"
✅ Resposta da Sofia: "Você tem 3 compromissos hoje..."
🗣️ Sofia fala a resposta
```

---

## ⚠️ IMPORTANTE - REINICIE O DJANGO

**O Django PRECISA ser reiniciado para carregar as novas dependências!**

### **1. Encontre o terminal do Django**

Procure por um terminal com:
```
[31/Oct/2025 14:30:20] "GET /api/chat/unread-count/ HTTP/1.1" 200 12
```

### **2. Pressione Ctrl+C**

### **3. Inicie novamente:**

```bash
python manage.py runserver 0.0.0.0:8000
```

### **4. Aguarde aparecer:**

```
Starting development server at http://0.0.0.0:8000/
Quit the server with CONTROL-C.
```

---

## 🐛 SE AINDA DER ERRO 500

### **Verifique os logs do Django:**

Quando você testar no app, olhe o terminal do Django.

**Se aparecer erro em vermelho:**
- Copie o erro completo
- Me envie para eu analisar

**Se aparecer:**
```
📱 Recebendo áudio do app mobile...
📁 Arquivo recebido: recording.m4a
✅ Texto reconhecido: 'qual minha agenda'
```

**Então está funcionando!** ✅

---

## 📋 CHECKLIST FINAL

Antes de testar, confirme:

- [ ] Django reiniciado (Ctrl+C e iniciou novamente)
- [ ] Expo reiniciado com --clear
- [ ] App fechado completamente no celular
- [ ] App reaberto e QR Code escaneado novamente
- [ ] Celular e PC na mesma rede Wi-Fi

---

## 🎤 TESTE AGORA!

1. ✅ **Reinicie o Django** (Ctrl+C e inicie novamente)
2. ✅ **Feche o app** no celular completamente
3. ✅ **Escaneie o QR Code** novamente
4. ✅ **Toque "Gravar Comando"**
5. ✅ **Fale:** "Qual minha agenda?"
6. ✅ **Aguarde** a mágica acontecer!

---

**🚀 Boa sorte! A Sofia está pronta! 🎤📱✨**

