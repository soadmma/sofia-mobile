#!/bin/bash

echo "🚀 Script para Subir Sofia Mobile para o GitHub"
echo "================================================"
echo ""

# Verificar se o Git está instalado
if ! command -v git &> /dev/null; then
    echo "❌ Git não está instalado!"
    echo "Execute: sudo apt install git"
    exit 1
fi

echo "✅ Git está instalado"
echo ""

# Verificar se já foi inicializado
if [ -d ".git" ]; then
    echo "⚠️  Repositório Git já existe nesta pasta"
    echo ""
    read -p "Deseja continuar mesmo assim? (s/n): " continuar
    if [ "$continuar" != "s" ]; then
        echo "❌ Operação cancelada"
        exit 0
    fi
else
    echo "📁 Inicializando repositório Git..."
    git init
    echo "✅ Repositório inicializado"
    echo ""
fi

# Solicitar nome de usuário do GitHub
echo "👤 Configuração do GitHub"
echo "========================"
read -p "Digite seu nome de usuário do GitHub: " github_user

if [ -z "$github_user" ]; then
    echo "❌ Nome de usuário não pode estar vazio!"
    exit 1
fi

# Solicitar nome do repositório
read -p "Digite o nome do repositório (padrão: sofia-mobile): " repo_name
repo_name=${repo_name:-sofia-mobile}

echo ""
echo "📋 Resumo:"
echo "  Usuário: $github_user"
echo "  Repositório: $repo_name"
echo "  URL: https://github.com/$github_user/$repo_name"
echo ""

read -p "Está correto? (s/n): " confirmar
if [ "$confirmar" != "s" ]; then
    echo "❌ Operação cancelada"
    exit 0
fi

echo ""
echo "📦 Adicionando arquivos..."
git add .

echo ""
echo "💾 Criando commit..."
git commit -m "🎉 Primeiro commit - Sofia Mobile App"

echo ""
echo "🔗 Configurando remote..."

# Verificar se remote já existe
if git remote | grep -q "origin"; then
    echo "⚠️  Remote 'origin' já existe. Removendo..."
    git remote remove origin
fi

git remote add origin "https://github.com/$github_user/$repo_name.git"

echo ""
echo "🌿 Renomeando branch para main..."
git branch -M main

echo ""
echo "📤 Enviando para o GitHub..."
echo ""
echo "⚠️  IMPORTANTE:"
echo "  - Se pedir senha, use um Personal Access Token"
echo "  - Crie em: https://github.com/settings/tokens"
echo "  - Marque a opção 'repo'"
echo ""

git push -u origin main

if [ $? -eq 0 ]; then
    echo ""
    echo "🎉 SUCESSO! Projeto enviado para o GitHub!"
    echo ""
    echo "🌐 Acesse seu repositório em:"
    echo "   https://github.com/$github_user/$repo_name"
    echo ""
    echo "📝 Para futuras atualizações, use:"
    echo "   git add ."
    echo "   git commit -m 'Sua mensagem'"
    echo "   git push"
    echo ""
else
    echo ""
    echo "❌ Erro ao enviar para o GitHub"
    echo ""
    echo "🔧 Possíveis soluções:"
    echo "  1. Certifique-se de que o repositório existe no GitHub"
    echo "  2. Crie em: https://github.com/new"
    echo "  3. Use um Personal Access Token ao invés de senha"
    echo "  4. Verifique sua conexão com a internet"
    echo ""
fi

