import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Router, RouterLink } from '@angular/router';
import { combineLatest, debounceTime, distinctUntilChanged, map, startWith, Subject } from 'rxjs';
import { LabNota } from '../../components/lab-nota/lab-nota';
import { GithubService } from '../../core/github.service';
import { SessaoService } from '../../core/sessao.service';
import { normalizar } from '../../core/texto';

@Component({
  selector: 'app-perfil',
  imports: [LabNota, RouterLink],
  template: `
    <header class="pagina-topo">
      <span class="sobretitulo">// rota protegida</span>
      <h1>Perfil</h1>
      <p>
        Você entrou como <strong>{{ sessao.email() }}</strong
        >. Esta página só abre com sessão: quem tenta acessar sem login é mandado para a tela de
        entrada pelo guard.
      </p>
      <div>
        <button type="button" class="btn btn-pequeno" (click)="sair()">Sair</button>
      </div>
    </header>

    <app-lab-nota
      tecnica="CanActivateFn + HttpInterceptorFn + RxJS"
      arquivo="src/app/pages/perfil/perfil.ts"
    >
      O guard (<code>core/auth.guard.ts</code>) protege a rota. A busca abaixo é um fluxo RxJS:
      <code>debounceTime(300)</code> espera você parar de digitar,
      <code>distinctUntilChanged()</code> ignora repetições, e <code>toSignal()</code> entrega o
      resultado ao template.
    </app-lab-nota>

    <section aria-labelledby="repos">
      <h2 id="repos">Meus repositórios no GitHub</h2>
      <div class="busca">
        <label for="busca-repo" class="visualmente-oculto">Buscar repositório</label>
        <input
          id="busca-repo"
          type="search"
          placeholder="buscar pelo nome…"
          autocomplete="off"
          (input)="termo.next($any($event.target).value)"
        />
        <span class="contagem" aria-live="polite">{{ repos()?.length ?? 0 }} repositórios</span>
      </div>

      @if (repos() === undefined) {
        <p class="suave">Carregando…</p>
      } @else {
        <ul class="lista">
          @for (r of repos(); track r.id) {
            <li>
              <a [href]="r.html_url" target="_blank" rel="noopener noreferrer">
                {{ r.name }}<span class="visualmente-oculto"> (abre em nova aba)</span>
              </a>
              @if (r.description) {
                <p class="desc">{{ r.description }}</p>
              }
              <p class="meta">
                @if (r.language) {
                  <span>{{ r.language }}</span>
                }
                <span
                  >atualizado em
                  {{ r.updated_at.slice(0, 10).split('-').reverse().join('/') }}</span
                >
              </p>
            </li>
          } @empty {
            <li class="suave">
              Nenhum repositório encontrado (ou a API do GitHub está limitando os pedidos agora).
            </li>
          }
        </ul>
      }
      <p class="suave rodape">Progresso de estudos: veja a <a routerLink="/trilha">trilha</a>.</p>
    </section>
  `,
  styles: `
    h2 {
      font-size: 22px;
      margin-bottom: 14px;
    }
    .busca {
      display: flex;
      gap: 12px;
      align-items: center;
      max-width: 560px;
      padding: 0 14px;
      border: 1px solid var(--cor-borda-forte);
      border-radius: var(--raio-grande);
      background: var(--cor-fundo-card);
    }
    .busca:focus-within {
      border-color: var(--cor-destaque);
    }
    input {
      flex: 1;
      min-width: 0;
      height: 48px;
      border: 0;
      background: none;
      font-family: var(--fonte-mono);
      outline: none;
    }
    .contagem {
      font-family: var(--fonte-mono);
      font-size: 12px;
      color: var(--cor-texto-secundario);
      white-space: nowrap;
    }
    .lista {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
      gap: 12px;
      margin-top: 20px;
      list-style: none;
    }
    .lista li {
      display: grid;
      gap: 6px;
      align-content: start;
      padding: 16px 18px;
      border: 1px solid var(--cor-borda);
      border-radius: var(--raio-grande);
      background: var(--cor-fundo-card);
    }
    .lista a {
      font-weight: 600;
    }
    .desc {
      font-size: 14px;
      color: var(--cor-texto-secundario);
    }
    .meta {
      display: flex;
      flex-wrap: wrap;
      gap: 4px 14px;
      font-family: var(--fonte-mono);
      font-size: 12px;
      color: var(--cor-texto-secundario);
    }
    .rodape {
      margin-top: 24px;
    }
  `,
})
export class Perfil {
  protected readonly sessao = inject(SessaoService);
  private readonly router = inject(Router);
  private readonly github = inject(GithubService);

  /** O "Subject" é a torneira: cada letra digitada entra por aqui */
  protected readonly termo = new Subject<string>();

  protected readonly repos = toSignal(
    combineLatest([
      this.github.repositorios(),
      this.termo.pipe(startWith(''), debounceTime(300), distinctUntilChanged()),
    ]).pipe(
      map(([lista, termo]) =>
        lista.filter((r) => !r.fork && normalizar(r.name).includes(normalizar(termo))),
      ),
    ),
  );

  protected sair() {
    this.sessao.sair();
    this.router.navigateByUrl('/login');
  }
}
