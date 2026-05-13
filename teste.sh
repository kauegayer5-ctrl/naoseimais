#!/bin/bash

# Script para iniciar um servidor local e testar o site Mercado Livre Roleta
# Execute este arquivo com: bash teste.sh

echo "🚀 Iniciando servidor de teste para o site Mercado Livre Roleta..."
echo ""

# Verifica se está na pasta correta
if [ ! -f "index.html" ]; then
    echo "❌ Erro: Execute este script da pasta raiz do projeto!"
    echo "cd /Users/lucas/Desktop/ML"
    echo "bash teste.sh"
    exit 1
fi

# Verifica se Python está instalado
if ! command -v python3 &> /dev/null; then
    echo "❌ Python 3 não está instalado!"
    exit 1
fi

echo "✅ Python 3 encontrado"
echo ""
echo "📁 Estrutura do projeto:"
ls -la | grep -E "^d|index.html|README"
echo ""

# Inicia servidor
echo "🌐 Iniciando servidor HTTP na porta 8000..."
echo ""
echo "Acesse: http://localhost:8000"
echo ""
echo "Fluxo de teste:"
echo "  1. Clique em 'GIRE PARA GANHAR'"
echo "  2. Aguarde a roleta girar"
echo "  3. Clique em 'ESCOLHER MEU PRODUTO'"
echo "  4. Selecione um produto"
echo "  5. Preencha o formulário"
echo "  6. Clique em 'Confirmar Compra'"
echo ""
echo "Pressione Ctrl+C para parar o servidor"
echo ""

cd /Users/lucas/Desktop/ML
python3 -m http.server 8000
