import { Component, input } from '@angular/core';
import { LabNota } from '../../components/lab-nota/lab-nota';
import { GithubUsuario } from '../../core/github.service';
import { SITE } from '../../site.config';

@Component({
  selector: 'app-sobre',
  imports: [LabNota],
  template: `
    <header class="pagina-topo">
      <span class="sobretitulo">// quem escreveu este laboratório</span>
      <h1>Sobre</h1>
    </header>

    <app-lab-nota
      tecnica="ResolveFn + withComponentInputBinding()"
      arquivo="src/app/core/usuario.resolver.ts"
    >
      O resolver busca o perfil no GitHub antes de a rota abrir, e o resultado chega direto no
      <code>input()</code> chamado <code>usuario</code>. Sem ActivatedRoute, sem snapshot.
    </app-lab-nota>

    <section class="perfil">
      @if (usuario(); as u) {
        <img [src]="u.avatar_url" alt="" width="96" height="96" class="avatar" />
        <div class="dados">
          <h2>{{ u.name }}</h2>
          <p class="cargo">Suporte Técnico e Desenvolvedor Full-stack · SEDSODH-RJ</p>
          <p class="numeros">
            <span
              ><strong>{{ u.public_repos }}</strong> repositórios</span
            >
            <span
              ><strong>{{ u.followers }}</strong> seguidores</span
            >
          </p>
          <a [href]="u.html_url" target="_blank" rel="noopener noreferrer">
            github.com/{{ u.login }}<span class="visualmente-oculto"> (abre em nova aba)</span> ↗
          </a>
        </div>
      } @else {
        <p class="suave">
          Não foi possível falar com a API do GitHub agora (ela limita 60 pedidos por hora sem
          login). O resolver devolveu <code>null</code> e a página abriu mesmo assim, como deve ser.
        </p>
      }
    </section>

    <section class="texto">
      <p>
        Comecei este app em março de 2026, sabendo HTML e CSS e com a meta de aprender Angular para
        o primeiro emprego na área. A rotina era simples: mais de duas horas por dia, uma aula de
        cada vez, commit a cada avanço.
      </p>
      <p>
        Meses depois, os mesmos padrões que estão aqui (guards, interceptors, formulários reativos,
        signals) rodam na intranet da Secretaria de Estado de Desenvolvimento Social e Direitos
        Humanos do RJ, agora com NestJS, PostgreSQL e Docker do outro lado da API.
      </p>
      <p>
        <a [href]="site.autorUrl">Portfólio completo em marc.os.eti.br</a>
      </p>
    </section>
  `,
  styles: `
    .perfil {
      display: flex;
      flex-wrap: wrap;
      gap: 24px;
      align-items: center;
      max-width: 760px;
      padding: 24px;
      border: 1px solid var(--cor-borda);
      border-radius: var(--raio-grande);
      background: var(--cor-fundo-card);
    }
    .avatar {
      border-radius: 50%;
      border: 2px solid var(--cor-destaque-borda);
    }
    .dados {
      display: grid;
      gap: 6px;
    }
    h2 {
      font-size: 24px;
    }
    .cargo {
      color: var(--cor-texto-secundario);
    }
    .numeros {
      display: flex;
      gap: 18px;
      font-size: 14px;
      color: var(--cor-texto-secundario);
    }
    .numeros strong {
      font-family: var(--fonte-mono);
      color: var(--cor-texto);
    }
    .texto {
      display: grid;
      gap: 14px;
      max-width: 68ch;
      margin-top: 32px;
      font-size: 17px;
    }
  `,
})
export class Sobre {
  /** Vem do resolver da rota (withComponentInputBinding entrega os dados resolvidos como input) */
  readonly usuario = input<GithubUsuario | null>(null);
  protected readonly site = SITE;
}
