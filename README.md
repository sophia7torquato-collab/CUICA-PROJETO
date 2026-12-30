# Cuíca — MVP (Desafio Tech Sisters)

Site estático desenvolvido para o **Desafio Tech Sisters** (HTML5, CSS3 e JavaScript puro), sem frameworks, sem Node/npm e sem etapa de build, pronto para publicação direta na pasta `public_html` da HostGator.

## Estrutura do Projeto

```text
.
├── index.html   # Estrutura SPA (8 áreas navegáveis por hash), copywriting e formulários
├── style.css    # Design system (paleta marrom/papel/rosa), responsividade e cursor SVG
├── script.js    # Base curada (21 links), busca/filtros, expiração, localStorage, API e Pitch
├── vagas.php    # Endpoint PHP simples na HostGator para compartilhar vagas em vagas.json
└── README.md    # Documentação do projeto
```

## Funcionalidades Implementadas

1. **Header fixo e navegação responsiva** (menu hambúrguer no mobile) com logo vetorial inline (SVG + `Patrick Hand`) e 8 áreas navegáveis por hash:
   - **Início** (`#inicio`): Hero, proposta, Quem somos, Por que Cuíca?, Como contribuir e Manifesto.
   - **Oportunidades** (`#oportunidades`): mural colaborativo com busca textual, 8 filtros (`Todas`, `Remoto`, `Flexível`, `Banco de talentos`, `Afirmativa mulheres`, `Capacitação`, `Voluntariado`, `Apoio psicológico`), links externos (`target="_blank" rel="noopener noreferrer"`), modal para indicação colaborativa e regra de validade (**3 meses** para vagas comuns; **bancos de talentos sempre abertos**).
   - **Voluntariado** (`#voluntariado`): iniciativa curada (id 11).
   - **Capacitação** (`#capacitacao`): iniciativas curadas (ids 10 e 12–18).
   - **Acolhimento Psicológico** (`#acolhimento`): canais curados de apoio emocional e atendimento psicológico (ids 19–21).
   - **Mães Empreendedoras** (`#maes-empreendedoras`): vitrine ativa no MVP com exemplos ilustrativos e formulário de cadastro com status **"Em triagem · pendente de aprovação"** (salvo em `localStorage`, separado da vitrine aprovada).
   - **Em Breve** (`#em-breve`): **Mentoria** (cadastro de interesse para mentora/mentorada sujeito a triagem, salvo em `localStorage`) e **Parceiros** (previsão de benefícios e descontos).
   - **Pitch** (`#pitch`): espaço dedicado ao vídeo de até 5 minutos no YouTube, configurável via constante `PITCH_EMBED_URL` no `script.js` (acessível sem login).

## Persistência no MVP (`localStorage` + E-mail)

Todos os envios ficam salvos localmente no navegador para demonstração imediata:
- `cuica_oportunidades_sugeridas_v1` — oportunidades indicadas via modal
- `cuica_vitrine_cadastros_v1` — negócios enviados para triagem na vitrine
- `cuica_mentoria_interesse_v1` — cadastros de interesse em mentoria (mentora/mentorada)

Em paralelo, os 3 formulários enviam os dados por e-mail via **FormSubmit** usando a constante `FORMSUBMIT_DESTINO` no `script.js` (configurada para `gestao@redecuica.com`; basta confirmar o 1º e-mail de ativação enviado pelo FormSubmit após o primeiro teste no ar).

## Configuração do Pitch (YouTube)

1. Suba o vídeo de até 5 minutos no YouTube como **Público** ou **Não listado**.
2. Abra `script.js` e preencha a constante `PITCH_EMBED_URL` na linha 16:
   ```js
   const PITCH_EMBED_URL = "https://www.youtube.com/embed/SEU_ID_AQUI";
   ```
   *(Links nos formatos `watch?v=`, `youtu.be/` e `shorts/` também são convertidos automaticamente para `/embed/`.)*

## Como Rodar Localmente

Basta abrir `index.html` no navegador ou subir um servidor estático simples na pasta raiz:

```bash
python3 -m http.server 8080
```

Depois acesse `http://localhost:8080`.

## Publicação na HostGator (`public_html`)

1. Acesse o **cPanel** da HostGator e abra o **Gerenciador de Arquivos**.
2. Entre na pasta `public_html`.
3. Envie `index.html`, `style.css` e `script.js` diretamente na raiz de `public_html`.
4. Verifique se o certificado **SSL (HTTPS)** do domínio está ativo e valide o site em aba anônima no desktop e no celular.

## Stack e Boas Práticas

- **Tecnologias:** HTML5 semântico, CSS3 (variáveis `:root`, layout mobile-first) e JavaScript vanilla (`'use strict'`).
- **Acessibilidade:** link de pular conteúdo, `aria-label`, `aria-live`, `aria-current`, foco visível (`:focus-visible`), suporte a teclado (`Escape` para fechar menu/modal) e `prefers-reduced-motion`.
