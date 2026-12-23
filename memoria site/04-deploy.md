# FoxEditor - Deploy

## Repositório GitHub
https://github.com/davifiec2025-art/foxedito-code

## Plataforma de Deploy
Netlify (recomendado) ou GitHub Pages

## Arquivo de Configuração
netlify.toml inclui:
- publish = "."
- functions = "netlify/functions"
- Headers de segurança: X-Frame-Options DENY, X-Content-Type-Options nosniff, Referrer-Policy strict-origin-when-cross-origin, Permissions-Policy
- Content-Security-Policy para páginas .html
- Redirects: /* para /index.html

## Passos para Publicar no Netlify
1. Criar repositório no GitHub (já feito: foxedito-code)
2. Conectar repositório ao Netlify (netlify.app → Add new site → Import existing project)
3. Netlify detecta netlify.toml e faz deploy automático
4. Site disponível em https://SEU_SITE.netlify.app/

## Observação
Git não estava instalado inicialmente, foi instalado posteriormente (versão 2.56.1.windows.2)
Commit inicial: 9573fd1
