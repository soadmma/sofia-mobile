#!/usr/bin/env python3
"""
Script para criar repositório no GitHub e fazer push
"""
import requests
import subprocess
import sys
import json

# Configurações
GITHUB_USER = "soadmma"
REPO_NAME = "sofia-mobile"
REPO_DESCRIPTION = "🎤 Assistente de voz inteligente com React Native, Expo e Google Gemini AI"

def criar_repositorio(username, password):
    """Cria um repositório no GitHub"""
    
    print("🔐 Tentando autenticar no GitHub...")
    
    # Endpoint da API do GitHub
    url = "https://api.github.com/user/repos"
    
    # Dados do repositório
    data = {
        "name": REPO_NAME,
        "description": REPO_DESCRIPTION,
        "private": False,
        "auto_init": False
    }
    
    # Fazer requisição
    response = requests.post(
        url,
        auth=(username, password),
        json=data,
        headers={"Accept": "application/vnd.github.v3+json"}
    )
    
    if response.status_code == 201:
        print("✅ Repositório criado com sucesso!")
        repo_data = response.json()
        return repo_data['clone_url'], repo_data['html_url']
    elif response.status_code == 422:
        print("⚠️  Repositório já existe!")
        return f"https://github.com/{username}/{REPO_NAME}.git", f"https://github.com/{username}/{REPO_NAME}"
    else:
        print(f"❌ Erro ao criar repositório: {response.status_code}")
        print(f"Resposta: {response.text}")
        return None, None

def fazer_push(clone_url, username, password):
    """Faz push do código para o GitHub"""
    
    print("\n📤 Fazendo push para o GitHub...")
    
    # Adicionar remote
    subprocess.run(["git", "remote", "remove", "origin"], capture_output=True)
    subprocess.run(["git", "remote", "add", "origin", clone_url], check=True)
    
    # Renomear branch
    subprocess.run(["git", "branch", "-M", "main"], check=True)
    
    # Fazer push com credenciais
    clone_url_with_auth = clone_url.replace("https://", f"https://{username}:{password}@")
    
    result = subprocess.run(
        ["git", "push", "-u", clone_url_with_auth, "main"],
        capture_output=True,
        text=True
    )
    
    if result.returncode == 0:
        print("✅ Push realizado com sucesso!")
        return True
    else:
        print(f"❌ Erro ao fazer push:")
        print(result.stderr)
        return False

def main():
    print("🚀 Criando repositório Sofia Mobile no GitHub")
    print("=" * 50)
    print(f"Usuário: {GITHUB_USER}")
    print(f"Repositório: {REPO_NAME}")
    print("=" * 50)
    print()
    
    # Senha fornecida
    password = "Pass6162@"
    
    # Criar repositório
    clone_url, html_url = criar_repositorio(GITHUB_USER, password)
    
    if not clone_url:
        print("\n❌ Não foi possível criar o repositório")
        print("\n⚠️  IMPORTANTE:")
        print("O GitHub não aceita mais senhas para autenticação via API.")
        print("Você precisa criar um Personal Access Token:")
        print()
        print("1. Acesse: https://github.com/settings/tokens")
        print("2. Clique em 'Generate new token (classic)'")
        print("3. Marque a opção 'repo'")
        print("4. Copie o token gerado")
        print("5. Use o token no lugar da senha")
        print()
        sys.exit(1)
    
    # Fazer push
    if fazer_push(clone_url, GITHUB_USER, password):
        print()
        print("🎉 SUCESSO! Projeto enviado para o GitHub!")
        print()
        print("🌐 Acesse seu repositório em:")
        print(f"   {html_url}")
        print()
        print("📝 Para futuras atualizações:")
        print("   git add .")
        print("   git commit -m 'Sua mensagem'")
        print("   git push")
        print()
    else:
        print()
        print("❌ Erro ao enviar código")
        print()
        print("⚠️  O GitHub não aceita mais senhas!")
        print("Você precisa usar um Personal Access Token.")
        print()
        print("📝 Como criar um token:")
        print("1. Acesse: https://github.com/settings/tokens")
        print("2. Clique em 'Generate new token (classic)'")
        print("3. Dê um nome: 'Sofia Mobile'")
        print("4. Marque a opção 'repo' (todas as sub-opções)")
        print("5. Clique em 'Generate token'")
        print("6. COPIE O TOKEN (você não verá novamente!)")
        print()
        print("📤 Depois execute:")
        print(f"   git push https://{GITHUB_USER}:SEU_TOKEN@github.com/{GITHUB_USER}/{REPO_NAME}.git main")
        print()

if __name__ == "__main__":
    main()

