import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DIARIO } from '../../dados/diario.data';
import { TRILHA } from '../../dados/trilha.data';
import { SITE } from '../../site.config';

/** Cada página do laboratório e a técnica do Angular que ela demonstra */
const EXPERIMENTOS = [
  {
    rota: '/trilha',
    titulo: 'Trilha',
    tecnica: 'signals + computed()',
    texto: 'Os tópicos estudados, filtrados por situação sem nenhum subscribe.',
  },
  {
    rota: '/diario',
    titulo: 'Diário de bordo',
    tecnica: '@for + dados estáticos',
    texto: 'A conversa real das aulas, do primeiro “pwd” ao Angular.',
  },
  {
    rota: '/sobre',
    titulo: 'Sobre',
    tecnica: 'resolver + HttpClient',
    texto: 'Perfil do GitHub carregado antes de a página abrir.',
  },
  {
    rota: '/login',
    titulo: 'Entrar',
    tecnica: 'formulário reativo',
    texto: 'Validação de e-mail e senha, com mensagens acessíveis.',
  },
  {
    rota: '/perfil',
    titulo: 'Perfil',
    tecnica: 'guard + interceptor + RxJS',
    texto: 'Rota protegida e busca nos repositórios com debounce.',
  },
];

@Component({
  selector: 'app-inicio',
  imports: [RouterLink],
  template: `
    <section class="hero">
      <span class="sobretitulo">// laboratório e diário de bordo</span>
      <h1>
        Onde eu aprendi Angular,<br />
        <span class="destaque">um experimento por vez.</span>
      </h1>
      <p class="lead">
        Em março de 2026 eu sabia HTML e CSS. Este app foi o caderno de exercícios: cada página
        testa uma técnica do Angular, e o diário guarda as aulas como aconteceram. Hoje esses mesmos
        padrões rodam em produção na intranet de uma secretaria de estado.
      </p>
      <div class="cta">
        <a class="btn btn-primario" routerLink="/diario">Ler o diário</a>
        <a class="btn" routerLink="/trilha">Ver a trilha</a>
      </div>
    </section>

    <section class="numeros" aria-label="Em números">
      <a routerLink="/diario"
        ><strong>{{ mensagens }}</strong> mensagens no diário</a
      >
      <a routerLink="/trilha"
        ><strong>{{ aplicados }}/{{ total }}</strong> tópicos aplicados</a
      >
      <a [href]="site.curso"><strong>1</strong> curso que nasceu daqui</a>
    </section>

    <section class="bloco" aria-labelledby="experimentos">
      <span class="sobretitulo">// os experimentos</span>
      <h2 id="experimentos">Uma técnica em cada página</h2>
      <ul class="experimentos">
        @for (e of experimentos; track e.rota) {
          <li>
            <a [routerLink]="e.rota">
              <span class="tecnica">{{ e.tecnica }}</span>
              <span class="titulo">{{ e.titulo }}</span>
              <span class="texto">{{ e.texto }}</span>
            </a>
          </li>
        }
      </ul>
    </section>
  `,
  styles: `
    .hero {
      display: grid;
      gap: 22px;
      max-width: 760px;
      padding: 72px 0 48px;
      animation: surgir 0.5s ease-out both;
    }
    h1 {
      font-size: clamp(36px, 5.6vw, 56px);
      line-height: 1.06;
      letter-spacing: -0.035em;
    }
    .destaque {
      color: var(--cor-destaque);
    }
    .lead {
      font-size: 18px;
      color: var(--cor-texto-secundario);
    }
    .cta {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
    }
    .numeros {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      border: 1px solid var(--cor-borda);
      border-radius: var(--raio-grande);
      overflow: hidden;
    }
    .numeros a {
      display: grid;
      gap: 2px;
      padding: 20px 24px;
      color: var(--cor-texto-secundario);
      font-size: 14px;
      text-decoration: none;
    }
    .numeros a + a {
      border-left: 1px solid var(--cor-borda);
    }
    .numeros a:hover {
      background: var(--cor-fundo-card);
    }
    .numeros strong {
      font-family: var(--fonte-mono);
      font-size: 28px;
      font-weight: 500;
      color: var(--cor-texto);
    }
    .bloco {
      display: grid;
      gap: 10px;
      padding-top: 72px;
    }
    h2 {
      font-size: clamp(26px, 3.6vw, 34px);
      margin-bottom: 20px;
    }
    .experimentos {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 14px;
      list-style: none;
    }
    .experimentos a {
      display: grid;
      gap: 8px;
      height: 100%;
      padding: 22px;
      border: 1px solid var(--cor-borda);
      border-radius: var(--raio-grande);
      background: var(--cor-fundo-card);
      color: var(--cor-texto);
      text-decoration: none;
      transition:
        border-color 0.15s,
        transform 0.15s;
    }
    .experimentos a:hover {
      border-color: var(--cor-destaque-borda);
      transform: translateY(-2px);
    }
    .tecnica {
      font-family: var(--fonte-mono);
      font-size: 13px;
      color: var(--cor-destaque);
    }
    .titulo {
      font-size: 19px;
      font-weight: 600;
    }
    .texto {
      font-size: 14.5px;
      color: var(--cor-texto-secundario);
    }
    @media (max-width: 640px) {
      .numeros {
        grid-template-columns: 1fr;
      }
      .numeros a + a {
        border-left: 0;
        border-top: 1px solid var(--cor-borda);
      }
    }
  `,
})
export class Inicio {
  protected readonly site = SITE;
  protected readonly experimentos = EXPERIMENTOS;
  protected readonly mensagens = DIARIO.length;
  protected readonly total = TRILHA.length;
  protected readonly aplicados = TRILHA.filter((t) => t.situacao === 'aplicado').length;
}
