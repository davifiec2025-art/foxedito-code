# FoxEditor

Site moderno, elegante e responsivo para divulgação de serviços de edição de vídeo.

**Stack:** HTML5 + CSS3 + JavaScript (puro, sem dependências)  
**Deploy:** Netlify (recomendado) ou GitHub Pages

## Estrutura

```
index.html          # Página inicial (Hero)
sobre.html          # Sobre Mim
servicos.html       # Serviços
portfolio.html      # Portfólio (com filtros e modal "Assistir")
diferenciais.html   # Diferenciais
depoimentos.html    # Depoimentos
processo.html       # Processo de trabalho
faq.html            # Perguntas frequentes
contato.html        # Contato + formulário de orçamento
privacidade.html    # Política de privacidade
termos.html         # Termos de uso
cookies.html        # Política de cookies
reembolso.html      # Política de reembolso
css/style.css       # Estilos (glassmorphism, partículas, dark mode, responsivo)
js/script.js        # Interatividade compartilhada
```

## Recursos

- Visual minimalista: preto, roxo escuro e branco
- Partículas animadas no hero com neon roxo
- Efeito glassmorphism em cartões
- Animações suaves ao rolar (reveal)
- Filtros de categoria no portfólio
- Modal "Assistir" nos projetos
- FAQ com accordion
- Formulário de contato (simulação de envio)
- Botão flutuante do WhatsApp
- Botão "Voltar ao topo"
- Navbar fixa que esconde ao rolar
- Tema claro/escuro (memória no navegador)
- Responsivo (mobile-first)
- SEO: meta tags Open Graph
- Acessibilidade: link "Pular para conteúdo", foco visível por teclado, ARIA
- Banner de consentimento de cookies
- Páginas legais: privacidade, termos, cookies, reembolso

## Deploy no Netlify (recomendado)

O site inclui um `netlify.toml` com headers de segurança configurados (CSP, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy).

1. Crie um repositório público no GitHub (ex.: `foxeditor`).
2. No repositório, clique em **"Upload files"** e envie todos os arquivos desta pasta (incluindo `css/`, `js/`, `netlify.toml` e todos os `.html`).
   - Ou, se tiver o Git instalado localmente:
     ```powershell
     git init
     git add .
     git commit -m "Primeira versão do site FoxEditor"
     git branch -M main
     git remote add origin https://github.com/SEU_USUARIO/foxeditor.git
     git push -u origin main
     ```
3. No Netlify (netlify.app), clique em **"Add new site" → "Import an existing project"** e conecte seu repositório GitHub.
4. O Netlify detecta o `netlify.toml` e faz o deploy automaticamente.
5. O site ficará disponível em `https://SEU_SITE.netlify.app/`.

## Deploy no GitHub Pages (alternativa)

1. No GitHub, vá em **Settings → Pages**.
2. Em **Build and deployment → Source**, selecione **Deploy from a branch**.
3. Em **Branch**, escolha `main` e a pasta `/ (root)`, depois clique em **Save**.

## Ajustar a URL do site

No `<head>` de cada `.html`, atualize a propriedade `og:url` com o endereço real do seu site:

```html
<meta property="og:url" content="https://SEU_SITE.netlify.app/" />
```

## Segurança

Headers de segurança configurados via `netlify.toml`:
- **CSP** — restringe fontes de scripts, estilos, fontes, imagens e conexões
- **X-Frame-Options: DENY** — previne clickjacking
- **X-Content-Type-Options: nosniff** — previne MIME sniffing
- **Referrer-Policy: strict-origin-when-cross-origin** — controla informações de referência
- **Permissions-Policy** — desabilita câmera, microfone, geolocalização e pagamento

## Contato no site

Os links já estão configurados com os contatos reais:
- **WhatsApp:** 5519978228164
- **E-mail:** davifiec2025@gmail.com
- **Instagram:** @_fox_editor
- **Discord:** Servidor FoxEditor

## Fontes

As fontes **Poppins** e **Inter** são carregadas do Google Fonts automaticamente via `<link>` no `<head>` de cada página.
