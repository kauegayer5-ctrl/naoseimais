# Estrutura do Site - Mercado Livre Roleta

## 📋 Documentação dos Redirecionamentos

Este documento descreve todos os redirecionamentos configurados no site da roleta Mercado Livre.

### Fluxo Principal

1. **Página Inicial** (`/index.html`)
   - Usuário clica em "GIRE PARA GANHAR"
   - Roleta gira por 8.8 segundos
   - Se vencer, popup é exibido

2. **Botão "ESCOLHER MEU PRODUTO"** → `/recompensas/index.html`
   - Redireciona para página de seleção de prêmios
   - Mantém os parâmetros UTM da URL original

3. **Seleção de Produto** (`/recompensas/index.html`)
   - Usuário seleciona um produto da grid de 9 produtos
   - Cada produto tem um desconto diferente
   - Clique redireciona para → `/recompensas/checkout.html?product=XXX&discount=YY`

4. **Checkout** (`/recompensas/checkout.html`)
   - Formulário com dados do cliente:
     - Nome Completo
     - E-mail
     - Telefone
     - CPF
     - Endereço completo
     - Cidade, Estado, CEP
   - Botão "Confirmar Compra" redireciona para → `/recompensas/confirmacao.html?name=XXX`

5. **Confirmação** (`/recompensas/confirmacao.html`)
   - Exibe mensagem de sucesso
   - Gera código de pedido único
   - Fornece data estimada de entrega
   - Opções para:
     - Voltar para a Roleta
     - Ir para Mercado Livre oficial

### API Backend

Há uma chamada para `/api/funnel-live.php` que registra:
- Página: 'roleta'
- Session ID (gerado ou recuperado da sessão)

### Estrutura de Diretórios

```
/Users/lucas/Desktop/ML/
├── index.html                    # Página principal da roleta
├── images/                       # Imagens do site (precisa preencher)
│   ├── Kq9KebWaqcjr.webp       # Logo Mercado Livre
│   ├── HP8WO0LgL076.png         # Ícone
│   ├── iBf2J4CAXSoq.png         # Imagem da roleta
│   └── TyARcuTQffCX.png         # Botão central da roleta
├── media/                        # Arquivos de áudio
│   ├── xKplfZqxE1gO.mp3         # Som de giro
│   └── HCDtImp3WL3Y.mp3         # Som de vitória
├── js/                          # Scripts JavaScript
│   ├── wxzEAEqEeg6p.js
│   ├── lq4EIeCPTo0Y.js
│   ├── DcnEpUWnwCzC.js
│   ├── RYGapRtQ4TT7.js
│   ├── SPATVHJy8wpS.js
│   ├── juc8RKG7FW0e.js
│   ├── s96M0osoPip1.js
│   └── Mr8zM8bZIg9z.js
├── api/                         # Backend (opcional)
│   └── funnel-live.php          # Log de eventos
└── recompensas/                 # Páginas de prêmios
    ├── index.html               # Seleção de produtos
    ├── checkout.html            # Formulário de compra
    └── confirmacao.html         # Confirmação de pedido
```

### Parâmetros UTM

O site mantém parâmetros UTM através de toda a jornada:
- `utm_source`
- `utm_medium`
- `utm_campaign`
- `utm_content`
- `utm_term`

Todos esses parâmetros são preservados ao redirecionar entre páginas.

### Scripts de Rastreamento Inclusos

1. **TikTok Pixel** - Rastreamento de conversão
2. **Facebook Pixel** - Rastreamento de eventos Meta
3. **PostHog** - Analytics
4. **UTMify** - Pixel de conversão
5. **Custom Tracking** - Session tracking via `/api/funnel-live.php`

### Como Testar

1. Acesse `file:///Users/lucas/Desktop/ML/index.html` no navegador
2. Clique em "GIRE PARA GANHAR"
3. Aguarde a roleta girar
4. Clique em "ESCOLHER MEU PRODUTO"
5. Selecione um produto
6. Preencha o formulário de checkout
7. Clique em "Confirmar Compra"
8. Veja a confirmação do pedido

### Notas Importantes

- O HTML original foi preservado exatamente como fornecido
- Todos os redirecionamentos utilizam caminhos relativos para funcionar em qualquer ambiente
- Os parâmetros UTM são mantidos através de `URLSearchParams`
- As imagens de perfil dos usuários na prova social vêm de uma URL externa (mpromganh.com)
- Os scripts de tracking são carregados de CDNs externas

### Customização

Para redirecionar para URLs reais:

1. **Checkout para loja real:**
   ```javascript
   window.location.href = 'https://seu-dominio.com/checkout?product=' + encodeURIComponent(productName);
   ```

2. **Para integrar com API backend:**
   ```javascript
   fetch('/api/checkout', {
     method: 'POST',
     headers: {'Content-Type': 'application/json'},
     body: JSON.stringify(formData)
   });
   ```

3. **Para integrar com serviço de pagamento:**
   - Stripe
   - PayPal
   - PagSeguro
   - Mercado Pago
