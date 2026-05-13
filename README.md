# 🎡 Site Mercado Livre - Roleta de Prêmios

Site interativo da roleta Mercado Livre com sistema completo de redirecionamentos e página de checkout.

## ✨ Características

- ✅ Roleta interativa totalmente funcional
- ✅ Animações suaves e efeitos de som
- ✅ Página de seleção de produtos com 9 prêmios diferentes
- ✅ Formulário de checkout completo
- ✅ Página de confirmação de pedido
- ✅ Suporte a parâmetros UTM em toda a jornada
- ✅ Prova social com lista de usuários
- ✅ Layout responsivo para mobile
- ✅ HTML original preservado sem alterações

## 📁 Estrutura do Projeto

```
/Users/lucas/Desktop/ML/
├── index.html                    # 🎡 Página principal da roleta
├── recompensas/
│   ├── index.html               # 🎁 Seleção de produtos
│   ├── checkout.html            # 💳 Formulário de compra
│   └── confirmacao.html         # ✅ Confirmação do pedido
├── images/                       # 📸 Imagens (adicionar manualmente)
├── media/                        # 🔊 Áudio (adicionar manualmente)
├── js/                          # 📜 Scripts JavaScript
├── api/                         # 🔌 Backend (futuro)
├── REDIRECIONAMENTOS.md         # 📋 Documentação dos fluxos
└── README.md                    # 📖 Este arquivo
```

## 🚀 Como Usar

### 1. Abrir o Site Localmente

**Opção A - Arquivo Local (Simples)**
```bash
# Abra a pasta no Finder e clique duplo em index.html
# Ou use este comando no Terminal:
open /Users/lucas/Desktop/ML/index.html
```

**Opção B - Servidor HTTP (Recomendado)**
```bash
# Se você tem Python 3 instalado:
cd /Users/lucas/Desktop/ML
python3 -m http.server 8000

# Depois acesse no navegador:
# http://localhost:8000
```

**Opção C - Usar VS Code Live Server**
```bash
1. Instale a extensão "Live Server" no VS Code
2. Clique direito em index.html
3. Selecione "Open with Live Server"
```

### 2. Testar o Fluxo Completo

1. **Página Inicial:** Clique em "GIRE PARA GANHAR"
2. **Roleta:** Aguarde 8.8 segundos para a roleta girar
3. **Popup de Vitória:** Clique em "ESCOLHER MEU PRODUTO →"
4. **Prêmios:** Selecione um dos 9 produtos disponíveis
5. **Checkout:** Preencha o formulário com dados fictícios
6. **Confirmação:** Veja a mensagem de sucesso

## 🔄 Fluxo de Redirecionamentos

```
index.html (Roleta)
    ↓
    Clica "ESCOLHER MEU PRODUTO"
    ↓
recompensas/index.html (Produtos)
    ↓
    Seleciona um produto
    ↓
recompensas/checkout.html (Formulário)
    ↓
    Preenche dados
    ↓
recompensas/confirmacao.html (Sucesso)
    ↓
    "Voltar para Roleta" ou "Ir para Mercado Livre"
```

## 🎨 Customização

### Adicionar Imagens

Coloque as imagens necessárias em `/images/`:
- `Kq9KebWaqcjr.webp` - Logo do Mercado Livre
- `HP8WO0LgL076.png` - Ícone/Badge
- `iBf2J4CAXSoq.png` - Imagem da roleta
- `TyARcuTQffCX.png` - Botão central

### Adicionar Áudio

Coloque os arquivos de áudio em `/media/`:
- `xKplfZqxE1gO.mp3` - Som de giro
- `HCDtImp3WL3Y.mp3` - Som de vitória

### Modificar Produtos

Edite `recompensas/index.html`, procure pela seção `.products-grid`:

```html
<div class="product-card" onclick="selectProduct('Seu Produto', 95)">
  <div class="product-emoji">🎁</div>
  <div class="product-name">Seu Produto</div>
  <div class="discount-badge">95% OFF</div>
</div>
```

### Integrar com Backend Real

1. **Endpoints necessários:**
   - POST `/api/funnel-live.php` - Registrar eventos
   - POST `/api/checkout` - Processar pedidos
   - GET `/api/confirmation/{orderId}` - Obter dados do pedido

2. **Modificar checkout.html:**
```javascript
async function handleCheckout(event) {
  event.preventDefault();
  const formData = new FormData(document.getElementById('checkout-form'));
  
  const response = await fetch('/api/checkout', {
    method: 'POST',
    body: formData
  });
  
  const data = await response.json();
  window.location.href = `confirmacao.html?orderId=${data.orderId}`;
}
```

## 🔐 Segurança

- ❌ **NÃO** armazene dados sensíveis no cliente
- ✅ Valide todos os dados do formulário no servidor
- ✅ Use HTTPS em produção
- ✅ Implemente CORS adequadamente
- ✅ Sanitize inputs para evitar XSS

## 📊 Parâmetros UTM Suportados

O site mantém automaticamente:
- `utm_source` - Fonte do tráfego
- `utm_medium` - Meio (CPC, social, etc)
- `utm_campaign` - Campanha
- `utm_content` - Conteúdo específico
- `utm_term` - Palavra-chave

**Exemplo de URL com UTM:**
```
http://localhost:8000?utm_source=facebook&utm_medium=social&utm_campaign=birthday_2026
```

Estes parâmetros serão mantidos em todos os redirecionamentos.

## 📱 Responsividade

O site é totalmente responsivo e funciona em:
- ✅ Desktop (1920px+)
- ✅ Tablet (768px+)
- ✅ Mobile (320px+)

## 🐛 Troubleshooting

### Imagens não aparecem
- Adicione os arquivos em `/images/`
- Verifique os nomes dos arquivos

### Áudio não funciona
- Adicione os arquivos em `/media/`
- Pode ser bloqueado pelo navegador (libere autoplay)

### Redirecionamentos não funcionam
- Use um servidor HTTP (não arquivo local)
- Verifique os caminhos relativos
- Abra o console (F12) para ver erros

### Formulário não envia
- Preencha todos os campos obrigatórios
- Valide os dados (CPF, CEP, etc)

## 📞 Contato e Suporte

Para issues ou dúvidas, verificar:
1. Console do navegador (F12)
2. Arquivo `REDIRECIONAMENTOS.md` para documentação completa
3. Código JavaScript nos arquivos HTML

## 📄 Licença

Desenvolvido em 2026 para Mercado Livre

---

**Versão:** 1.0  
**Última Atualização:** 23 de Abril de 2026
