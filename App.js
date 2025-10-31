import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Alert,
  Platform,
} from 'react-native';
import { Audio } from 'expo-av';
import * as Speech from 'expo-speech';
import axios from 'axios';

export default function App() {
  const [recording, setRecording] = useState(null);
  const [isRecording, setIsRecording] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [recognizedText, setRecognizedText] = useState('');
  const [sofiaResponse, setSofiaResponse] = useState('');
  const [conversationHistory, setConversationHistory] = useState([]);
  const [permissionGranted, setPermissionGranted] = useState(false);

  // URL do seu backend Django
  const BACKEND_URL = 'http://192.168.3.13:8000';

  useEffect(() => {
    requestPermissions();
  }, []);

  const requestPermissions = async () => {
    try {
      const { status } = await Audio.requestPermissionsAsync();
      if (status === 'granted') {
        setPermissionGranted(true);
        await Audio.setAudioModeAsync({
          allowsRecordingIOS: true,
          playsInSilentModeIOS: true,
        });
      } else {
        Alert.alert(
          'Permissão Necessária',
          'Precisamos de acesso ao microfone para funcionar.',
          [{ text: 'OK' }]
        );
      }
    } catch (error) {
      console.error('Erro ao solicitar permissões:', error);
    }
  };

  const startRecording = async () => {
    try {
      if (!permissionGranted) {
        await requestPermissions();
        return;
      }

      const { recording: newRecording } = await Audio.Recording.createAsync(
        Audio.RecordingOptionsPresets.HIGH_QUALITY
      );

      setRecording(newRecording);
      setIsRecording(true);
      setRecognizedText('');
      setSofiaResponse('');
    } catch (error) {
      console.error('Erro ao iniciar gravação:', error);
      Alert.alert('Erro', 'Não foi possível iniciar a gravação.');
    }
  };

  const stopRecording = async () => {
    if (!recording) return;

    try {
      setIsRecording(false);
      await recording.stopAndUnloadAsync();
      const uri = recording.getURI();

      setRecording(null);

      if (uri) {
        await processAudio(uri);
      }
    } catch (error) {
      console.error('Erro ao parar gravação:', error);
      Alert.alert('Erro', 'Não foi possível processar a gravação.');
    }
  };

  const processAudio = async (audioUri) => {
    setIsProcessing(true);

    try {
      // Criar FormData para enviar o arquivo
      const formData = new FormData();

      // Adicionar o arquivo de áudio
      formData.append('audio', {
        uri: audioUri,
        type: 'audio/m4a',
        name: 'recording.m4a',
      });

      formData.append('user_id', '1');

      // Enviar para o backend Django
      const response = await axios.post(
        `${BACKEND_URL}/api/sofia/process-audio/`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
          timeout: 30000,
        }
      );

      const data = response.data;
      const recognizedCommand = data.recognized_text || '';
      const sofiaText = data.response || 'Desculpe, não entendi.';

      setRecognizedText(recognizedCommand);
      setSofiaResponse(sofiaText);

      // Adicionar ao histórico
      setConversationHistory((prev) => [
        ...prev,
        { type: 'user', text: recognizedCommand },
        { type: 'sofia', text: sofiaText },
      ]);

      // Falar a resposta
      speakResponse(sofiaText);
    } catch (error) {
      console.error('Erro ao processar áudio:', error);
      const errorMsg =
        'Desculpe, não consegui processar seu comando. Verifique se o servidor está rodando.';
      setSofiaResponse(errorMsg);
      Alert.alert('Erro', errorMsg);
    } finally {
      setIsProcessing(false);
    }
  };

  const speakResponse = (text) => {
    setIsSpeaking(true);
    Speech.speak(text, {
      language: 'pt-BR',
      pitch: 1.0,
      rate: 0.9,
      onDone: () => {
        setIsSpeaking(false);
      },
      onError: () => {
        setIsSpeaking(false);
      },
    });
  };

  const toggleRecording = () => {
    if (isRecording) {
      stopRecording();
    } else {
      startRecording();
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>🎤 Sofia</Text>
        <Text style={styles.subtitle}>Assistente de Voz</Text>
      </View>

      {/* Status */}
      <View style={styles.statusContainer}>
        {isRecording && (
          <View style={styles.listeningIndicator}>
            <View style={[styles.pulse, styles.pulse1]} />
            <View style={[styles.pulse, styles.pulse2]} />
            <View style={[styles.pulse, styles.pulse3]} />
            <Text style={styles.micIcon}>🎤</Text>
          </View>
        )}

        <Text style={styles.statusText}>
          {isRecording
            ? '🎤 Gravando... Fale agora!'
            : isProcessing
            ? '🤖 Processando...'
            : isSpeaking
            ? '🗣️ Respondendo...'
            : '⏸️ Toque no botão para falar'}
        </Text>
      </View>

      {/* Texto Reconhecido */}
      {recognizedText ? (
        <View style={styles.recognizedBox}>
          <Text style={styles.recognizedLabel}>Você disse:</Text>
          <Text style={styles.recognizedText}>{recognizedText}</Text>
        </View>
      ) : null}

      {/* Resposta da Sofia */}
      {sofiaResponse ? (
        <View style={styles.responseBox}>
          <Text style={styles.responseLabel}>Sofia:</Text>
          <Text style={styles.responseText}>{sofiaResponse}</Text>
        </View>
      ) : null}

      {/* Histórico */}
      <ScrollView style={styles.historyContainer}>
        {conversationHistory.map((item, index) => (
          <View
            key={index}
            style={[
              styles.historyItem,
              item.type === 'user' ? styles.userMessage : styles.sofiaMessage,
            ]}
          >
            <Text style={styles.historyLabel}>
              {item.type === 'user' ? 'Você:' : 'Sofia:'}
            </Text>
            <Text style={styles.historyText}>{item.text}</Text>
          </View>
        ))}
      </ScrollView>

      {/* Botão Principal */}
      <TouchableOpacity
        style={[
          styles.mainButton,
          isRecording ? styles.buttonRecording : styles.buttonIdle,
        ]}
        onPress={toggleRecording}
        disabled={isProcessing || isSpeaking || !permissionGranted}
      >
        {isProcessing ? (
          <ActivityIndicator size="large" color="#fff" />
        ) : (
          <>
            <Text style={styles.buttonIcon}>
              {isRecording ? '⏹️' : '🎤'}
            </Text>
            <Text style={styles.buttonText}>
              {isRecording ? 'Parar Gravação' : 'Gravar Comando'}
            </Text>
          </>
        )}
      </TouchableOpacity>

      {/* Instruções */}
      <View style={styles.instructions}>
        <Text style={styles.instructionsText}>
          💡 Dica: Toque no botão e diga seu comando
        </Text>
        <Text style={styles.instructionsText}>
          Exemplos: "Qual minha agenda?" ou "Crie uma tarefa"
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
    paddingTop: Platform.OS === 'ios' ? 50 : 30,
    paddingHorizontal: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#f97316',
  },
  subtitle: {
    fontSize: 18,
    color: '#94a3b8',
    marginTop: 5,
  },
  statusContainer: {
    alignItems: 'center',
    marginBottom: 20,
    minHeight: 150,
  },
  listeningIndicator: {
    width: 100,
    height: 100,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  pulse: {
    position: 'absolute',
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#f97316',
  },
  pulse1: {
    opacity: 0.3,
  },
  pulse2: {
    opacity: 0.2,
  },
  pulse3: {
    opacity: 0.1,
  },
  micIcon: {
    fontSize: 40,
  },
  statusText: {
    fontSize: 18,
    color: '#94a3b8',
    textAlign: 'center',
  },
  recognizedBox: {
    backgroundColor: '#2d3748',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
  },
  recognizedLabel: {
    fontSize: 14,
    color: '#94a3b8',
    marginBottom: 5,
  },
  recognizedText: {
    fontSize: 16,
    color: '#fff',
  },
  responseBox: {
    backgroundColor: '#f97316',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
  },
  responseLabel: {
    fontSize: 14,
    color: '#fff',
    fontWeight: 'bold',
    marginBottom: 5,
  },
  responseText: {
    fontSize: 16,
    color: '#fff',
  },
  historyContainer: {
    flex: 1,
    marginBottom: 20,
  },
  historyItem: {
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
  },
  userMessage: {
    backgroundColor: '#2d3748',
    alignSelf: 'flex-end',
    maxWidth: '80%',
  },
  sofiaMessage: {
    backgroundColor: '#374151',
    alignSelf: 'flex-start',
    maxWidth: '80%',
  },
  historyLabel: {
    fontSize: 12,
    color: '#94a3b8',
    marginBottom: 3,
  },
  historyText: {
    fontSize: 14,
    color: '#fff',
  },
  mainButton: {
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
    marginBottom: 20,
  },
  buttonIdle: {
    backgroundColor: '#f97316',
  },
  buttonRecording: {
    backgroundColor: '#dc2626',
  },
  buttonIcon: {
    fontSize: 32,
    marginBottom: 5,
  },
  buttonText: {
    fontSize: 18,
    color: '#fff',
    fontWeight: 'bold',
  },
  instructions: {
    backgroundColor: '#2d3748',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
  },
  instructionsText: {
    fontSize: 12,
    color: '#94a3b8',
    textAlign: 'center',
    marginBottom: 5,
  },
});


