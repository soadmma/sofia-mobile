#!/usr/bin/env python3
"""
Script para testar o endpoint de processamento de áudio
"""
import requests
import sys

BACKEND_URL = 'http://192.168.3.13:8000'

def test_endpoint():
    """Testa se o endpoint está acessível"""
    try:
        print("🔍 Testando endpoint...")
        print(f"URL: {BACKEND_URL}/api/sofia/process-audio/")
        
        # Criar um arquivo de áudio vazio para teste
        import tempfile
        with tempfile.NamedTemporaryFile(suffix='.m4a', delete=False) as f:
            f.write(b'test')
            temp_path = f.name
        
        # Enviar requisição
        with open(temp_path, 'rb') as audio_file:
            files = {'audio': ('test.m4a', audio_file, 'audio/m4a')}
            data = {'user_id': '1'}
            
            response = requests.post(
                f'{BACKEND_URL}/api/sofia/process-audio/',
                files=files,
                data=data,
                timeout=10
            )
        
        print(f"\n📊 Status Code: {response.status_code}")
        print(f"📄 Response: {response.text[:500]}")
        
        if response.status_code == 200:
            print("\n✅ Endpoint está funcionando!")
        else:
            print(f"\n❌ Erro: Status {response.status_code}")
            
    except requests.exceptions.ConnectionError:
        print("\n❌ ERRO: Não foi possível conectar ao Django")
        print("Certifique-se de que o Django está rodando:")
        print("  python manage.py runserver 0.0.0.0:8000")
    except Exception as e:
        print(f"\n❌ ERRO: {str(e)}")
    finally:
        # Limpar arquivo temporário
        import os
        try:
            os.unlink(temp_path)
        except:
            pass

if __name__ == '__main__':
    test_endpoint()

