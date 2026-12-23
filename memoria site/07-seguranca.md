# FoxEditor - Segurança

## Headers de Segurança (netlify.toml)
- X-Frame-Options: DENY
- X-Content-Type-Options: nosniff
- Referrer-Policy: strict-origin-when-cross-origin
- Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()
- X-XSS-Protection: 1; mode=block
- Content-Security-Policy: default-src 'self'; script-src 'self' https://fonts.googleapis.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: https:; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'

## Formulário de Contato
- Usa data-endpoint="" (não conectado ainda)
- Não imprime mensagem de sucesso falsa
- Validação HTML5 nativa (required)
- Mensagem: "Nada foi enviado: este formulário ainda não está conectado."

## Regras do Floor Hallmark Aplicadas
0 FAIL nas gates de segurança:
- Sem eval(), document.write()
- Sem handlers de evento inline
- Sem target="_blank"
- localStorage apenas para preferências não sensíveis
- Acessibilidade: skip link, foco visível, ARIA labels
- Imagens com alt
- Links externos usam HTTPS

## Páginas Legais
- privacidade.html - Política de Privacidade
- termos.html - Termos de Uso
- cookies.html - Política de Cookies
- reembolso.html - Política de Reembolso
- Banner de consentimento de cookies automático em todas as páginas
