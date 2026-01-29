# OCEANTECH Service & Engineering - Site Institucional

## 📦 Build para Produção

Para gerar os arquivos estáticos para hospedagem:

```bash
cd /app/frontend
ng build --configuration production
```

Os arquivos serão gerados na pasta `dist/frontend/browser/`.

## 🚀 Deploy na Hostinger

1. **Acesse o painel da Hostinger**
2. **Vá em "Gerenciador de Arquivos"**
3. **Navegue até `public_html`**
4. **Faça upload de todos os arquivos da pasta `dist/frontend/browser/`**

### Configuração do .htaccess (Apache)

Crie um arquivo `.htaccess` na raiz do `public_html` com:

```apache
RewriteEngine On
RewriteBase /
RewriteRule ^index\.html$ - [L]
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule . /index.html [L]
```

## ⚙️ Configurações Importantes

### EmailJS

As credenciais do EmailJS já estão configuradas em:
`src/app/services/email.service.ts`

- SERVICE_ID: `service_umjhu7r`
- TEMPLATE_ID: `template_txh7vwk`
- PUBLIC_KEY: `QbswSpJ5rmTsbh3EB`

**⚠️ IMPORTANTE:** Configure o domínio whitelist no painel do EmailJS para permitir apenas seu domínio de produção.

### Assets

Pastas preparadas para logos:
- `/assets/projects/` - Imagens de projetos
- `/assets/partners/` - Logos de parceiros
- `/assets/clients/` - Logos de clientes

## 📱 Funcionalidades

- ✅ Site responsivo (mobile-first)
- ✅ SEO otimizado
- ✅ Formulário de contato com EmailJS
- ✅ Integração WhatsApp
- ✅ Smooth scroll
- ✅ Header sticky
- ✅ Animações CSS
- ✅ 13 áreas de serviço detalhadas
- ✅ Galeria de projetos
- ✅ Seções de parceiros e clientes

## 🎨 Identidade Visual

- **Cor Principal:** #034d2d (Verde institucional)
- **Fonte Headings:** Montserrat
- **Fonte Body:** Inter
- **Estilo:** Clean, Corporativo, Industrial Premium

## 📞 Contato

- **Telefone:** (79) 99913-5228
- **Email:** contato@oceantechse.com
- **WhatsApp:** https://wa.me/5579999135228

---

© 2024 OCEANTECH Service & Engineering
