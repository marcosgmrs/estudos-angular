# Estudos Angular · instruções para agentes

Laboratório de estudos de Angular (Angular 22, standalone, signals, zoneless), publicado em
https://meu-app-angular.os.eti.br. Cada página demonstra uma técnica e tem um `<app-lab-nota>`
dizendo qual e em que arquivo: ao mudar a técnica de uma página, atualize a nota.

- `npm start` · `npm test` · `npx ng build`
- Dados em `src/app/dados/` (diário das aulas e trilha); o diário é histórico: não reescreva mensagens.
- O login é de estudo (sem servidor). O interceptor nunca envia token para outra origem.
- A CSP do `vercel.json` só libera `api.github.com` e `avatars.githubusercontent.com` além do próprio site.
- Português do Brasil, sem emojis como ícones; WCAG AA (axe sem violações, nos dois temas).
- Componentes standalone sem `standalone: true`; `host` em vez de `@HostListener`; `inject()`.
