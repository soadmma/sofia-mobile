# 📱 Sofia App - Assistente de Voz Mobile

## 🎯 App React Native com Expo - 100% GRATUITO

Este é o aplicativo mobile da Sofia, sua assistente de voz pessoal!

---

## ✅ O QUE FOI CRIADO

### **Funcionalidades:**
- ✅ Reconhecimento de voz em português (pt-BR)
- ✅ Detecção automática de "OK Sofia"
- ✅ Síntese de voz (Text-to-Speech)
- ✅ Integração com backend Django
- ✅ Interface moderna e responsiva
- ✅ Histórico de conversas
- ✅ Feedback visual e sonoro
- ✅ Permissões de microfone gerenciadas

### **Tecnologias:**
- React Native + Expo
- @react-native-voice/voice (reconhecimento de voz)
- expo-speech (síntese de voz)
- axios (comunicação com backend)

---

## 📋 PRÉ-REQUISITOS

### **No seu computador (Ubuntu):**
- ✅ Node.js 18+ (já instalado)
- ✅ npm (já instalado)
- ✅ Backend Django rodando

### **No seu celular:**
- ✅ iPhone ou Android
- ✅ App "Expo Go" instalado

---

## 🚀 COMO USAR (PASSO A PASSO)

### **Passo 1: Instalar Expo Go no Celular**

#### **iPhone:**
1. Abra a **App Store**
2. Procure por **"Expo Go"**
3. Instale o app
4. Abra o app

#### **Android:**
1. Abra a **Play Store**
2. Procure por **"Expo Go"**
3. Instale o app
4. Abra o app

---

### **Passo 2: Configurar o Backend**

1. **Descubra o IP do seu computador:**
```bash
# No Ubuntu, execute:
hostname -I
# Exemplo de saída: 192.168.1.100
```

2. **Edite o arquivo `App.js`:**
```javascript
// Linha 26 - Altere para o IP do seu computador
const BACKEND_URL = 'http://192.168.1.100:8000';
```

3. **Certifique-se de que o Django está rodando:**
```bash
# No diretório do projeto Django
python manage.py runserver 0.0.0.0:8000
```

---

### **Passo 3: Iniciar o App**

1. **No terminal, navegue até a pasta do app:**
```bash
cd sofia-app
```

2. **Inicie o Expo:**
```bash
npx expo start
```

3. **Você verá um QR Code no terminal**

---

### **Passo 4: Conectar o Celular**

#### **iPhone:**
1. Abra o app **Câmera**
2. Aponte para o **QR Code** no terminal
3. Toque na notificação que aparecer
4. O app abrirá no **Expo Go**

#### **Android:**
1. Abra o app **Expo Go**
2. Toque em **"Scan QR Code"**
3. Aponte para o **QR Code** no terminal
4. O app abrirá automaticamente

---

### **Passo 5: Usar a Sofia**

1. **Permita o acesso ao microfone** quando solicitado
2. Toque no botão **"Iniciar Escuta"**
3. Diga: **"OK Sofia, qual minha agenda?"**
4. Sofia responderá e continuará escutando!

---

## 🎤 COMANDOS DE VOZ

### **Ativação:**
- "OK Sofia" + comando
- "Sofia" + comando (após primeira ativação)

### **Exemplos:**
```
"OK Sofia, qual minha agenda?"
"OK Sofia, crie uma tarefa"
"OK Sofia, agende uma reunião"
"OK Sofia, quais são minhas tarefas?"
```

---

## 🔧 SOLUÇÃO DE PROBLEMAS

### **1. App não conecta ao backend**

**Problema:** "Não consegui processar seu comando"

**Solução:**
```bash
# 1. Verifique se o Django está rodando:
python manage.py runserver 0.0.0.0:8000

# 2. Verifique o IP do computador:
hostname -I

# 3. Certifique-se de que celular e computador estão na MESMA REDE Wi-Fi

# 4. Edite App.js com o IP correto:
const BACKEND_URL = 'http://SEU_IP_AQUI:8000';

# 5. Reinicie o app (pressione 'r' no terminal do Expo)
```

---

### **2. Reconhecimento de voz não funciona**

**Problema:** Microfone não capta a voz

**Solução:**
1. Verifique se permitiu acesso ao microfone
2. Feche e abra o app novamente
3. Nas configurações do celular, verifique permissões do Expo Go
4. Fale mais alto e próximo ao microfone

---

### **3. "OK Sofia" não é detectado**

**Problema:** App não reconhece o comando de ativação

**Solução:**
1. Fale claramente: **"OK Sofia"**
2. Aguarde o indicador de escuta (🎤 pulsante)
3. Tente variações:
   - "OK Sofia"
   - "Oi Sofia"
   - "Hey Sofia"

---

### **4. App trava ou fecha**

**Problema:** App para de funcionar

**Solução:**
```bash
# 1. No terminal do Expo, pressione:
r  # Recarregar app

# 2. Ou feche e abra o Expo Go novamente

# 3. Se persistir, reinicie o Expo:
Ctrl+C  # Parar
npx expo start  # Iniciar novamente
```

---

## 📱 TESTANDO SEM BACKEND

Se quiser testar apenas o reconhecimento de voz sem o backend:

1. **Comente a chamada ao backend em `App.js`:**
```javascript
const processCommand = async (command) => {
  setIsProcessing(true);
  
  // Comentar esta parte:
  /*
  try {
    const response = await axios.post(...);
    ...
  } catch (error) {
    ...
  }
  */
  
  // Adicionar resposta de teste:
  const sofiaText = `Você disse: ${command}`;
  setSofiaResponse(sofiaText);
  speakResponse(sofiaText);
  setIsProcessing(false);
};
```

2. **Reinicie o app (pressione 'r' no terminal)**

---

## 🎨 PERSONALIZAÇÃO

### **Mudar cores:**
Edite `styles` em `App.js`:
```javascript
const styles = StyleSheet.create({
  container: {
    backgroundColor: '#1a1a2e',  // Cor de fundo
  },
  title: {
    color: '#f97316',  // Cor do título
  },
  // ...
});
```

### **Mudar voz da Sofia:**
Edite `speakResponse` em `App.js`:
```javascript
Speech.speak(text, {
  language: 'pt-BR',
  pitch: 1.2,  // Tom de voz (0.5 a 2.0)
  rate: 1.0,   // Velocidade (0.5 a 2.0)
});
```

---

## 📊 ESTRUTURA DO PROJETO

```
sofia-app/
├── App.js              # Código principal do app
├── package.json        # Dependências
├── app.json            # Configurações do Expo
└── README.md           # Este arquivo
```

---

## 🔄 PRÓXIMOS PASSOS

### **Fase 1: Desenvolvimento (ATUAL)** ✅
- ✅ App funcionando no Expo Go
- ✅ Reconhecimento de voz
- ✅ Integração com backend
- ✅ Testes gratuitos ilimitados

### **Fase 2: Melhorias (OPCIONAL)**
- [ ] Adicionar autenticação de usuário
- [ ] Salvar histórico localmente
- [ ] Modo offline
- [ ] Notificações push

### **Fase 3: Publicação (SE QUISER)**
- [ ] Build para Android (APK)
- [ ] Publicar na Play Store ($25)
- [ ] Build para iOS (IPA)
- [ ] Publicar na App Store ($99/ano)

---

## 💰 CUSTOS

### **Desenvolvimento e Testes:**
- ✅ **R$ 0,00** - Totalmente gratuito!
- ✅ Testes ilimitados no Expo Go
- ✅ 30 builds gratuitos por mês (se precisar)

### **Publicação (Opcional):**
- Android (Play Store): $25 (uma vez)
- iOS (App Store): $99/ano

---

## 📞 COMANDOS ÚTEIS

```bash
# Iniciar o app
npx expo start

# Recarregar o app
# Pressione 'r' no terminal

# Limpar cache
npx expo start -c

# Ver logs
# Os logs aparecem automaticamente no terminal

# Parar o app
# Pressione Ctrl+C no terminal
```

---

## 🎯 DICAS

1. **Mantenha celular e computador na mesma rede Wi-Fi**
2. **Fale claramente e próximo ao microfone**
3. **Aguarde o indicador de escuta antes de falar**
4. **Use "OK Sofia" na primeira vez, depois apenas "Sofia"**
5. **Verifique se o Django está rodando antes de testar**

---

## ✅ CHECKLIST DE TESTE

- [ ] Expo Go instalado no celular
- [ ] Backend Django rodando (`python manage.py runserver 0.0.0.0:8000`)
- [ ] IP do computador configurado em `App.js`
- [ ] Celular e computador na mesma rede Wi-Fi
- [ ] App iniciado (`npx expo start`)
- [ ] QR Code escaneado
- [ ] Permissão de microfone concedida
- [ ] "OK Sofia" detectado
- [ ] Sofia respondeu

---

**🎉 Pronto! Agora você tem a Sofia no seu celular! 📱✨**

**Qualquer dúvida, verifique a seção "Solução de Problemas" acima.**

