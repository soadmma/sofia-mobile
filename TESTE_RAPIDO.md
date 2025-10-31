# 🚀 Teste Rápido - Sofia Mobile

## ✅ CHECKLIST ANTES DE TESTAR

### 1. Django está rodando?
```bash
# Verifique se o Django está ativo
curl http://192.168.3.13:8000/admin/
```

**Se não estiver rodando:**
```bash
cd /home/cyberforce/Documentos/TAREFAS_TASK\ CYBER
python manage.py runserver 0.0.0.0:8000
```

---

### 2. Dependências instaladas?
```bash
pip install SpeechRecognition pydub
```

---

### 3. Expo está rodando?
```bash
cd /home/cyberforce/Documentos/TAREFAS_TASK\ CYBER/sofia-app
npx expo start
```

---

## 📱 COMO TESTAR NO CELULAR

### **Passo 1: Escanear QR Code**
- Abra o Expo Go no celular
- Escaneie o QR Code que aparece no terminal

### **Passo 2: Permitir Microfone**
- Quando o app solicitar, permita acesso ao microfone

### **Passo 3: Gravar Comando**
1. Toque no botão laranja "Gravar Comando"
2. Fale claramente: **"Qual minha agenda?"**
3. Toque novamente para parar

### **Passo 4: Aguardar Resposta**
- App mostra "Processando..."
- Texto reconhecido aparece
- Sofia responde em voz

---

## 🐛 SOLUÇÃO DE PROBLEMAS

### **Erro: "Request failed with status code 500"**

**Causa:** Django com erro no processamento

**Solução:**
1. Verifique os logs do Django (terminal onde está rodando)
2. Instale as dependências:
   ```bash
   pip install SpeechRecognition pydub
   ```
3. Reinicie o Django

---

### **Erro: "Não foi possível transcrever o áudio"**

**Causa:** Áudio muito curto ou sem fala

**Solução:**
1. Fale mais devagar e claramente
2. Grave por pelo menos 2-3 segundos
3. Certifique-se de que está falando durante a gravação

---

### **Erro: "Cannot read property 'Base64' of undefined"**

**Causa:** Dependência não instalada

**Solução:**
```bash
cd sofia-app
npm install
npx expo start
```

---

### **App não conecta com Django**

**Causa:** IP incorreto ou rede diferente

**Solução:**
1. Verifique o IP do computador:
   ```bash
   ip addr show | grep "inet "
   ```

2. Se o IP mudou, edite `sofia-app/App.js`:
   ```javascript
   const BACKEND_URL = 'http://SEU_IP_AQUI:8000';
   ```

3. Certifique-se de que celular e computador estão na mesma rede Wi-Fi

---

## 📊 LOGS ÚTEIS

### **Ver logs do Django:**
- Olhe o terminal onde o Django está rodando
- Procure por linhas com 📱, 🎤, ✅, ❌

### **Ver logs do Expo:**
- Olhe o terminal onde o Expo está rodando
- Erros aparecem em vermelho

### **Ver logs do App:**
- No Expo, pressione `j` para abrir o debugger
- Ou use o React Native Debugger

---

## 🎯 TESTE SIMPLES

### **Comandos para testar:**
```
✅ "Qual minha agenda?"
✅ "Crie uma tarefa"
✅ "Quais são minhas tarefas?"
✅ "Como está o tempo?"
```

### **O que deve acontecer:**
1. Você grava o comando
2. App mostra "Processando..."
3. Texto reconhecido aparece: "qual minha agenda"
4. Resposta da Sofia aparece
5. Sofia fala a resposta

---

## 🔍 VERIFICAR SE ESTÁ FUNCIONANDO

### **1. Teste o endpoint Django:**
```bash
curl -X POST http://192.168.3.13:8000/api/sofia/process-audio/ \
  -F "audio=@/tmp/test.m4a" \
  -F "user_id=1"
```

### **2. Verifique se o app carregou:**
- Deve aparecer a tela com "🎤 Sofia"
- Botão laranja "Gravar Comando"

### **3. Teste a gravação:**
- Toque no botão
- Deve aparecer o indicador pulsante
- Status muda para "Gravando... Fale agora!"

---

## ✅ TUDO FUNCIONANDO?

Se tudo estiver OK, você deve ver:

```
1. ✅ Django rodando (porta 8000)
2. ✅ Expo rodando (porta 8081)
3. ✅ App carregado no celular
4. ✅ Microfone permitido
5. ✅ Gravação funcionando
6. ✅ Texto reconhecido
7. ✅ Sofia respondendo
8. ✅ Voz funcionando
```

---

## 🆘 AINDA COM PROBLEMAS?

### **Verifique:**
1. Django está rodando? `curl http://192.168.3.13:8000/admin/`
2. Expo está rodando? Veja o QR Code no terminal
3. Celular na mesma rede? Teste ping do celular para o PC
4. Dependências instaladas? `pip list | grep -i speech`
5. Logs do Django? Procure por erros em vermelho

### **Reinicie tudo:**
```bash
# 1. Parar Django (Ctrl+C)
# 2. Parar Expo (Ctrl+C)

# 3. Iniciar Django
cd /home/cyberforce/Documentos/TAREFAS_TASK\ CYBER
python manage.py runserver 0.0.0.0:8000

# 4. Iniciar Expo (em outro terminal)
cd /home/cyberforce/Documentos/TAREFAS_TASK\ CYBER/sofia-app
npx expo start

# 5. Recarregar app no celular
```

---

## 📝 NOTAS

- **Primeira gravação pode demorar mais** (inicialização do microfone)
- **Fale devagar e claramente** para melhor reconhecimento
- **Grave por 2-3 segundos no mínimo**
- **Aguarde o processamento** (pode levar 5-10 segundos)

---

**🎤 Boa sorte! Se funcionar, você terá a Sofia no seu celular! 📱✨**

