<div align="center">

<a href="https://meu-app-angular.os.eti.br">
  <picture>
    <source media="(prefers-color-scheme: light)" srcset="docs/marca/banner-claro.png">
    <img src="docs/marca/banner-escuro.png" alt="estudos~angular — onde eu aprendi Angular, um experimento por vez" width="100%">
  </picture>
</a>

<br><br>

<a href="https://meu-app-angular.os.eti.br"><img src="https://img.shields.io/badge/meu--app--angular.os.eti.br-0a0a0a?style=for-the-badge&logo=angular&logoColor=2dd4bf" alt="Site"/></a>
<a href="https://github.com/marcosgmrs/estudos-angular/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/marcosgmrs/estudos-angular/ci.yml?style=for-the-badge&label=CI&labelColor=0a0a0a&color=2dd4bf" alt="CI"/></a>
<a href="https://marc.os.eti.br"><img src="https://img.shields.io/badge/feito_por-marc.os-0a0a0a?style=for-the-badge&labelColor=0a0a0a&color=c8b560" alt="marc.os"/></a>

</div>

## O que é

O laboratório onde eu aprendi Angular, a partir de março de 2026, sabendo só HTML e CSS.
**Cada página demonstra uma técnica** e diz onde ela está no código:

| Página | Técnica |
|---|---|
| [Trilha](https://meu-app-angular.os.eti.br/trilha) | `signal()` + `computed()` |
| [Diário](https://meu-app-angular.os.eti.br/diario) | `@for` com `track`, dados estáticos |
| [Sobre](https://meu-app-angular.os.eti.br/sobre) | `ResolveFn` + `withComponentInputBinding()` + HttpClient |
| [Entrar](https://meu-app-angular.os.eti.br/login) | formulário reativo acessível |
| [Perfil](https://meu-app-angular.os.eti.br/perfil) | `CanActivateFn` + `HttpInterceptorFn` + RxJS (`debounceTime`) + `toSignal()` |

O **diário de bordo** guarda a conversa real das aulas. A **trilha** mostra cada tópico e onde
ele foi aplicado depois: a Intranet SEDSODH, o OPI-RJ, a OPI API e o portfólio. O curso que
nasceu daqui é o [Aprenda Angular](https://aprenda-angular.os.eti.br).

> O login é de mentirinha (não há servidor): serve para estudar guard e interceptor. O
> interceptor nunca manda o token para terceiros, como a API do GitHub.

## Stack

**Angular 22** (standalone, signals, sem zone.js) · RxJS · CSS puro · **Vitest** ·
**Vercel** (com CSP) · **GitHub Actions**. Tema claro/escuro, tamanho do texto e alto contraste,
da família visual [marc·os](https://marc.os.eti.br) ([`docs/IDENTIDADE.md`](docs/IDENTIDADE.md)).

## Rodando

```bash
npm install
npm start          # http://localhost:4200
npm test           # guard, interceptor e contrato dos dados
npx ng build
```

Histórico das aulas e briefing original: [`docs/PROGRESSO.md`](docs/PROGRESSO.md).
