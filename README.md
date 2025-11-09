# Landing Page — Início | Sobre mim | Contato

Template atualizado com:
- Paleta de cores personalizada: #8F2BC2, #733C8F, #A506F5, #50395C, #302A33
- Animações: hover em botões/links/cards
- Skeleton loading: carregamento inicial e esqueleto durante envio do formulário
- Arquivos: index.html, styles.css, script.js, README.md

Como usar
1. Baixe os arquivos para uma pasta.
2. Abra `index.html` no navegador (não há dependências externas).
3. Para envio real do formulário: integre com um backend ou serviço de forms (ex.: Formspree, Netlify Forms, ou seu próprio endpoint).

Observações técnicas
- A página usa classes `.is-loading` e `.loaded` para controlar skeletons e transições.
- O envio do formulário é simulado. No envio real, substitua a lógica dentro de `script.js` para chamar seu endpoint (fetch/XHR).
- Foco em acessibilidade: foco visível, atributos ARIA básicos e contraste melhorado.
