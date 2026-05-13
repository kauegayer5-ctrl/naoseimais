# 🧪 Guia de Testes - URLs e Exemplos

Este guia contém exemplos de URLs para testar o site com diferentes parâmetros.

## 🚀 Começar o Teste

### Iniciar Servidor
```bash
cd /Users/lucas/Desktop/ML
python3 -m http.server 8000
```

Depois acesse: `http://localhost:8000`

---

## 📱 URLs de Teste

### URL Base - Sem Parâmetros
```
http://localhost:8000/index.html
```

### URLs com Parâmetros UTM

#### Facebook
```
http://localhost:8000/?utm_source=facebook&utm_medium=social&utm_campaign=25anos&utm_content=feed
```

#### Google Ads
```
http://localhost:8000/?utm_source=google&utm_medium=cpc&utm_campaign=25anos&utm_content=search&utm_term=roleta+mercado+livre
```

#### Instagram
```
http://localhost:8000/?utm_source=instagram&utm_medium=social&utm_campaign=25anos&utm_content=story
```

#### Email Marketing
```
http://localhost:8000/?utm_source=email&utm_medium=newsletter&utm_campaign=25anos&utm_content=promo
```

#### WhatsApp
```
http://localhost:8000/?utm_source=whatsapp&utm_medium=messaging&utm_campaign=25anos
```

#### TikTok
```
http://localhost:8000/?utm_source=tiktok&utm_medium=social&utm_campaign=25anos&utm_content=video
```

---

## ✅ Sequência de Teste Completa

### Teste 1: Fluxo Básico
1. Acesse: `http://localhost:8000`
2. Clique em "GIRE PARA GANHAR"
3. Aguarde a roleta girar (8.8s)
4. Clique em "ESCOLHER MEU PRODUTO →"
5. Selecione um produto (exemplo: Geladeira)
6. Preencha o formulário:
   - Nome: `Teste Silva`
   - Email: `teste@example.com`
   - Telefone: `(11) 99999-9999`
   - CPF: `123.456.789-00`
   - Endereço: `Rua Teste, 123`
   - Cidade: `São Paulo`
   - Estado: `SP`
   - CEP: `01310-100`
7. Clique em "Confirmar Compra"
8. Veja confirmação com código do pedido

### Teste 2: Com Parâmetros UTM (Facebook)
```
http://localhost:8000/?utm_source=facebook&utm_medium=social&utm_campaign=25anos
```
- Repita o fluxo acima
- Verifique se os parâmetros persistem nas URLs de checkout e confirmação

### Teste 3: Diferentes Produtos
- Teste selecionando cada um dos 9 produtos
- Verifique se o desconto correto aparece no checkout
- Verifique o nome do produto na confirmação

### Teste 4: Mobile Responsivo
1. Abra DevTools (F12)
2. Clique em "Toggle Device Toolbar" (Ctrl+Shift+M)
3. Teste com diferentes tamanhos:
   - iPhone 12 (390px)
   - iPad (768px)
   - Tablet (1024px)
4. Repita o fluxo completo

### Teste 5: Navegação de Volta
- Na página de prêmios: Clique "Voltar"
- Na página de checkout: Clique "Voltar"
- Na página de confirmação: Clique "Voltar para a Roleta"
- Verifique se as URLs corretas são usadas

---

## 🎯 Casos de Uso

### Cenário 1: Usuário do Facebook
```
http://localhost:8000/?utm_source=facebook&utm_medium=social&utm_campaign=25anos&utm_content=feed&utm_term=desconto
```

**Resultado esperado:**
- Gira a roleta
- Vence e vai para prêmios
- Escolhe Geladeira Brastemp (95% OFF)
- Preenche formulário (pode testar com dados aleatórios)
- Recebe confirmação com código de pedido

### Cenário 2: Usuário de Busca Orgânica
```
http://localhost:8000/?utm_source=google&utm_medium=organic&utm_campaign=25anos
```

### Cenário 3: Usuário Direto
```
http://localhost:8000/
```

---

## 🔍 Verificações Técnicas

### Console do Navegador (F12)

#### Erros JavaScript
- [ ] Não deve haver erros vermelhos
- [ ] Warnings são aceitáveis
- [ ] Buscar por `Uncaught Error` ou similar

#### Network Tab
- [ ] Verificar status HTTP (200 OK para todos)
- [ ] Imagens: 404 é esperado (você não adicionou elas)
- [ ] Scripts: devem carregar
- [ ] Áudio: 404 é esperado

#### Console (aba Console)
```javascript
// Verificar parâmetros UTM
console.log(new URLSearchParams(window.location.search).toString());

// Deve retornar algo como:
// utm_source=facebook&utm_medium=social&utm_campaign=25anos
```

### Lighthouse (F12 → Lighthouse)
- [ ] Performance: 90+ é bom
- [ ] Acessibilidade: 90+ é bom
- [ ] Boas práticas: 90+ é bom
- [ ] SEO: 90+ é bom

---

## 🐛 Testes de Bug

### Teste 1: Clicar Múltiplas Vezes
- Clique rapidamente em "GIRE PARA GANHAR" 5 vezes
- **Esperado:** Apenas uma roleta gira por vez
- **Bug:** Se múltiplas roletas rodarem simultaneamente

### Teste 2: Preencher Incompleto
- Deixar campos em branco
- **Esperado:** Alerta ou erro de validação
- **Bug:** Se o formulário enviar sem validar

### Teste 3: Voltar Histórico do Navegador
- Preencha checkout e clique "Voltar"
- Clique voltando no histórico do navegador
- **Esperado:** Voltar para página anterior com dados preservados
- **Bug:** Se perder dados

### Teste 4: Abrir Links em Nova Aba
- Clique com Ctrl/Cmd em botões
- **Esperado:** Abrir em nova aba mantendo aba atual
- **Bug:** Se fechar a aba atual

### Teste 5: Navegador sem JavaScript
- Desativar JavaScript em DevTools
- **Esperado:** Página carrega mas funcionalidades não funcionam
- **Bug:** Se page quebrar completamente

---

## 📊 Testes de Performance

### Teste de Velocidade
```bash
# Usando curl
curl -w "@curl-format.txt" -o /dev/null -s http://localhost:8000

# Resultado esperado: < 500ms
```

### Teste de Carga
- Abra múltiplas abas simultaneamente (10+)
- **Esperado:** Todas funcionam normalmente
- **Bug:** Se alguma ficar lenta

### Teste de Memória
- DevTools → Memory → Take Snapshot
- Antes: ~50MB
- Após girar roleta: ~60MB
- **Bug:** Se crescer indefinidamente

---

## 🌐 Testes em Navegadores

### Chrome/Chromium ✅
- [ ] Testes básicos
- [ ] DevTools
- [ ] Performance

### Firefox ✅
- [ ] Testes básicos
- [ ] Responsividade

### Safari (Mac) ✅
- [ ] Testes básicos
- [ ] Áudio

### Edge ✅
- [ ] Testes básicos

---

## 📋 Checklist de Testes Finais

### Funcionalidade
- [ ] Roleta gira corretamente
- [ ] Popup de vitória aparece
- [ ] Botão "Escolher Produto" funciona
- [ ] 9 produtos aparecem
- [ ] Clique em produto redireciona
- [ ] Formulário valida
- [ ] Confirmação exibe código único
- [ ] Botões de confirmação funcionam

### Responsividade
- [ ] Desktop (1920px) ✅
- [ ] Laptop (1366px) ✅
- [ ] Tablet (768px) ✅
- [ ] Mobile (375px) ✅
- [ ] Mobile pequeno (320px) ✅

### Cross-browser
- [ ] Chrome ✅
- [ ] Firefox ✅
- [ ] Safari ✅
- [ ] Edge ✅

### Performance
- [ ] Lighthouse 90+ ✅
- [ ] Carregamento < 2s ✅
- [ ] Sem memory leaks ✅

### Segurança
- [ ] Sem erros de console ✅
- [ ] Validação de formulário ✅
- [ ] Sem exposição de dados ✅

### Analytics
- [ ] UTM parameters preserved ✅
- [ ] Tracking calls feitas ✅
- [ ] Sem erros de tracking ✅

---

## 🎉 Testes Aprovados!

Se todos os testes passarem, você pode:

1. ✅ Fazer deploy para produção
2. ✅ Compartilhar com stakeholders
3. ✅ Divulgar nos canais de marketing
4. ✅ Coletar métricas

---

## 📞 Comandos Úteis para Teste

### Limpar Cache
```javascript
// No console do navegador
localStorage.clear();
sessionStorage.clear();
location.reload();
```

### Ver Parâmetros UTM
```javascript
// No console
const params = new URLSearchParams(window.location.search);
console.table(Object.fromEntries(params));
```

### Simular Conexão Lenta
1. DevTools → Network
2. Throttling: "Slow 3G"
3. Repita testes

### Simular Offline
1. DevTools → Network
2. Offline: ☑️ checked
3. Verifique mensagens de erro

---

## ✨ Resultado Final

Depois de passar por todos esses testes, seu site estará:
- ✅ Totalmente funcional
- ✅ Pronto para produção
- ✅ Testado em múltiplos browsers
- ✅ Otimizado para performance
- ✅ Seguro e validado

Boa sorte! 🚀
