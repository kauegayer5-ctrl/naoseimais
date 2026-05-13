# 🚀 Guia de Deploy - Site Mercado Livre Roleta

Este documento contém as instruções para fazer deploy do site em produção.

## 📋 Pré-requisitos

- Domínio próprio (ex: roleta.mercadolivre.com.br)
- Hosting com suporte a PHP 7.4+ (se usar backend)
- SSL/HTTPS ativado
- Acesso FTP ou Git para deploy

## 🔧 Opção 1: Deploy com Hosting Compartilhado

### Passo 1: Preparar Arquivos

```bash
# Compactar arquivos
cd /Users/lucas/Desktop/ML
zip -r mercado-livre-roleta.zip .

# Descompactar no servidor via FTP
# Use cliente como FileZilla, Transmit, ou Cyberduck
```

### Passo 2: Configurar no Hosting

1. Fazer upload via FTP para pasta pública (geralmente `public_html/` ou `www/`)
2. Configurar domínio para apontar para essa pasta
3. Ativar HTTPS no painel de controle

### Passo 3: Testar

```
https://seu-dominio.com/index.html
```

## 🐳 Opção 2: Deploy com Docker

### Dockerfile

```dockerfile
FROM php:8.0-apache

# Habilitar mod_rewrite
RUN a2enmod rewrite

# Copiar arquivos
COPY . /var/www/html/

# Definir permissões
RUN chown -R www-data:www-data /var/www/html/

EXPOSE 80

CMD ["apache2-foreground"]
```

### Comandos

```bash
# Build da imagem
docker build -t mercado-livre-roleta .

# Rodar container
docker run -p 80:80 mercado-livre-roleta

# Acessar
# http://localhost
```

## 🐙 Opção 3: Deploy com Vercel (Recomendado)

### Passo 1: Preparar Repositório Git

```bash
cd /Users/lucas/Desktop/ML
git init
git add .
git commit -m "Initial commit: Mercado Livre Roleta"
```

### Passo 2: Fazer Push para GitHub

```bash
git remote add origin https://github.com/seu-usuario/mercado-livre-roleta.git
git branch -M main
git push -u origin main
```

### Passo 3: Deploy na Vercel

1. Acesse https://vercel.com
2. Clique em "New Project"
3. Selecione o repositório do GitHub
4. Configure as variáveis de ambiente
5. Deploy!

**vercel.json:**
```json
{
  "buildCommand": "echo 'Static site - no build needed'",
  "outputDirectory": ".",
  "public": true,
  "env": {
    "API_URL": "https://seu-dominio.com/api"
  }
}
```

## 🌐 Opção 4: Deploy com Netlify

```bash
# Instalar Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod --dir=/Users/lucas/Desktop/ML
```

## 🔒 Configurações de Segurança

### 1. HTTPS Obrigatório

Adicionar em `.htaccess`:

```apache
# Redirecionar HTTP para HTTPS
RewriteEngine On
RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]

# Remover www
RewriteCond %{HTTP_HOST} ^www\.(.*)$ [NC]
RewriteRule ^(.*)$ https://%1/$1 [R=301,L]
```

### 2. Headers de Segurança

```apache
# Content Security Policy
Header set Content-Security-Policy "default-src 'self'; script-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net https://analytics.tiktok.com https://connect.facebook.net; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: https:; connect-src 'self' https://mpromganh.com https://analytics.tiktok.com https://us.i.posthog.com https://connect.facebook.net"

# Outras headers importantes
Header set X-Content-Type-Options "nosniff"
Header set X-Frame-Options "SAMEORIGIN"
Header set X-XSS-Protection "1; mode=block"
Header set Referrer-Policy "strict-origin-when-cross-origin"
```

### 3. Proteção do Backend

Se usando PHP:

```php
// Validar origem
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $allowed_origins = ['https://seu-dominio.com', 'https://www.seu-dominio.com'];
    $origin = $_SERVER['HTTP_ORIGIN'] ?? '';
    
    if (!in_array($origin, $allowed_origins)) {
        http_response_code(403);
        die('Acesso negado');
    }
}
```

## 📊 Configurar Analytics

### Google Analytics 4

Adicionar a `index.html` dentro da tag `<head>`:

```html
<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

### Conversão de Objetivo

1. Acessar Google Analytics
2. Admin → Conversões → Novo evento de conversão
3. Nome: `roleta_compra_concluida`
4. Salvar

## 🔗 Integração com CDN

### Cloudflare (Recomendado)

1. Acessar https://www.cloudflare.com
2. Adicionar domínio
3. Mudar nameservers no registro
4. Ativar cache e HTTPS
5. Configurar regras de segurança

### CloudFront (AWS)

```bash
# Configurar distribuição CloudFront via AWS CLI
aws cloudfront create-distribution \
  --origin-domain-name seu-dominio.com \
  --default-root-object index.html \
  --viewer-protocol-policy redirect-to-https
```

## 📱 Configuração de Email

Para formulário de contato, usar SendGrid:

```php
<?php
require 'vendor/autoload.php';

$email = new \SendGrid\Mail\Mail();
$email->setFrom("noreply@seu-dominio.com", "Mercado Livre Roleta");
$email->setSubject("Pedido Confirmado");
$email->addTo($customer_email, $customer_name);

$email->addContent(
    "text/html",
    "<h1>Seu pedido foi confirmado!</h1><p>Código: {$order_code}</p>"
);

$sendgrid = new \SendGrid(getenv('SENDGRID_API_KEY'));

try {
    $response = $sendgrid->send($email);
} catch (Exception $e) {
    echo 'Erro: ' . $e->getMessage();
}
?>
```

## 🧪 Testes em Produção

### Checklist

- [ ] HTTPS está funcionando
- [ ] Redirecionamentos funcionam (usar extension Live Redirect)
- [ ] Imagens carregam
- [ ] Áudio funciona
- [ ] Formulário submete
- [ ] Emails são recebidos
- [ ] Analytics registra eventos
- [ ] Performance está OK (Lighthouse 90+)
- [ ] Mobile está responsivo
- [ ] Sem erros no console (F12)

### Testar Performance

```bash
# Verificar com PageSpeed Insights
https://pagespeed.web.dev/?url=https://seu-dominio.com

# Com Lighthouse
# Chrome DevTools → Lighthouse → Gerar relatório
```

## 🚨 Monitoramento

### Uptime Monitoring

Use serviço como:
- [Uptime Robot](https://uptimerobot.com) - Gratuito
- [Statuspage](https://www.statuspage.io)
- [New Relic](https://newrelic.com)

```bash
# Verificar status do site via command line
curl -I https://seu-dominio.com
```

### Logs e Erros

Ativar logs PHP:

```php
// Em api/funnel-live.php
error_log("Evento registrado: " . json_encode($input), 0);
```

Ver logs via SSH:
```bash
tail -f /var/log/php-errors.log
```

## 📈 Escalabilidade

Se o site crescer:

1. **Cache estático**: Usar Varnish ou Nginx
2. **CDN global**: Usar Cloudflare, Fastly
3. **Database**: Migrar para PostgreSQL ou MySQL
4. **Load balancing**: Usar HAProxy ou AWS ALB
5. **Auto-scaling**: Configurar no Kubernetes ou Heroku

## 💾 Backup

Fazer backup regular:

```bash
# Via SSH
tar -czf backup-$(date +%Y%m%d).tar.gz /var/www/html/

# Fazer upload para S3
aws s3 cp backup-*.tar.gz s3://seu-bucket/backups/
```

## 📞 Suporte

Se tiver problemas:

1. Verificar logs (F12 no navegador)
2. Testar em navegadores diferentes
3. Verificar SSL/TLS (https://www.sslshopper.com/ssl-checker.html)
4. Contatar provedor de hosting

---

**Última Atualização:** 23 de Abril de 2026
