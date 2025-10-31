#!/bin/bash

echo "🚀 Setup Completo do Git para Sofia Mobile"
echo "==========================================="
echo ""

# Limpar configuração anterior se existir
if [ -d ".git" ]; then
    echo "🗑️  Removendo configuração Git anterior..."
    rm -rf .git
fi

echo "📁 Inicializando repositório Git..."
git init

echo "👤 Configurando usuário..."
git config user.name "soadmma"
git config user.email "soadmma@users.noreply.github.com"

echo "📦 Adicionando arquivos..."
git add .

echo "💾 Criando commit..."
git commit -m "🎉 Primeiro commit - Sofia Mobile App - Assistente de Voz Inteligente com React Native e Google Gemini AI"

echo "🔗 Adicionando remote..."
git remote add origin https://github.com/soadmma/sofia-mobile.git

echo "🌿 Renomeando branch para main..."
git branch -M main

echo ""
echo "✅ Configuração concluída!"
echo ""
echo "📤 Agora execute:"
echo "   git push -u origin main"
echo ""
echo "⚠️  Quando pedir credenciais:"
echo "   Username: soadmma"
echo "   Password: USE O TOKEN (não a senha!)"
echo ""
echo "🔑 Crie o token em: https://github.com/settings/tokens"
echo ""

