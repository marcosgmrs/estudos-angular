import { Component, computed, signal } from '@angular/core';
import { LabNota } from '../../components/lab-nota/lab-nota';
import { FASES, Situacao, SITUACOES, TRILHA } from '../../dados/trilha.data';

@Component({
  selector: 'app-trilha',
  imports: [LabNota],
  template: `
    <header class="pagina-topo">
      <span class="sobretitulo">// de HTML e CSS ao full-stack</span>
      <h1>Trilha</h1>
      <p>
        O que eu estudei, na ordem em que estudei, e onde cada tópico foi parar de verdade.
        {{ aplicados() }} de {{ total }} já estão em projetos em produção.
      </p>
      <div class="barra" aria-hidden="true"><span [style.width.%]="percentual()"></span></div>
    </header>

    <app-lab-nota tecnica="signal() + computed()" arquivo="src/app/pages/trilha/trilha.ts">
      O filtro abaixo é um signal; a lista agrupada por fase é um computed(), que recalcula sozinho
      quando o filtro muda. Nenhum subscribe, nenhum ngOnInit.
    </app-lab-nota>

    <div class="filtros" role="group" aria-label="Filtrar por situação">
      <button type="button" [attr.aria-pressed]="!filtro()" (click)="filtro.set(null)">
        Todos
      </button>
      @for (s of situacoes; track s) {
        <button type="button" [attr.aria-pressed]="filtro() === s" (click)="filtro.set(s)">
          {{ rotulos[s] }}
        </button>
      }
    </div>

    @for (fase of porFase(); track fase.id) {
      <section class="fase" [attr.aria-labelledby]="'fase-' + fase.id">
        <div class="cabeca">
          <h2 [id]="'fase-' + fase.id">{{ fase.titulo }}</h2>
          <p class="suave">{{ fase.descricao }}</p>
        </div>
        <ul class="topicos">
          @for (t of fase.topicos; track t.id) {
            <li [class]="t.situacao">
              <span class="marca" aria-hidden="true">{{
                t.situacao === 'aplicado' ? '✓' : t.situacao === 'estudando' ? '…' : '○'
              }}</span>
              <span class="corpo">
                <span class="titulo">{{ t.titulo }}</span>
                @if (t.naPratica) {
                  <span class="pratica">na prática: {{ t.naPratica }}</span>
                }
              </span>
              <span class="etiqueta" [class.etiqueta-neutra]="t.situacao !== 'aplicado'">{{
                rotulos[t.situacao]
              }}</span>
            </li>
          }
        </ul>
      </section>
    }
  `,
  styles: `
    .pagina-topo .barra {
      max-width: 360px;
    }
    .filtros {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }
    .filtros button {
      min-height: 34px;
      padding: 0 12px;
      border: 1px solid var(--cor-borda-forte);
      border-radius: 999px;
      background: none;
      color: var(--cor-texto-secundario);
      font-size: 14px;
    }
    .filtros button[aria-pressed='true'] {
      border-color: var(--cor-destaque-fundo);
      background: var(--cor-destaque-fundo);
      color: var(--cor-sobre-destaque);
      font-weight: 600;
    }
    .fase {
      display: grid;
      grid-template-columns: 240px 1fr;
      gap: 32px;
      padding: 36px 0;
      border-bottom: 1px solid var(--cor-borda);
    }
    .cabeca {
      display: grid;
      gap: 6px;
      align-content: start;
    }
    h2 {
      font-size: 20px;
    }
    .cabeca p {
      font-size: 14px;
    }
    .topicos {
      list-style: none;
      display: grid;
      gap: 2px;
    }
    .topicos li {
      display: flex;
      gap: 14px;
      align-items: baseline;
      padding: 10px 4px;
      border-bottom: 1px solid var(--cor-borda);
    }
    .marca {
      flex: 0 0 18px;
      font-family: var(--fonte-mono);
      color: var(--cor-texto-secundario);
    }
    .aplicado .marca {
      color: var(--cor-sucesso);
      font-weight: 700;
    }
    .corpo {
      display: grid;
      flex: 1;
      gap: 2px;
    }
    .titulo {
      font-size: 16px;
    }
    .pratica {
      font-family: var(--fonte-mono);
      font-size: 12.5px;
      color: var(--cor-texto-secundario);
    }
    @media (max-width: 760px) {
      .fase {
        grid-template-columns: 1fr;
        gap: 12px;
      }
    }
  `,
})
export class Trilha {
  protected readonly total = TRILHA.length;
  protected readonly rotulos = SITUACOES;
  // Só as situações que existem hoje na trilha (um filtro vazio não ajuda ninguém)
  protected readonly situacoes = (Object.keys(SITUACOES) as Situacao[]).filter((s) =>
    TRILHA.some((t) => t.situacao === s),
  );
  protected readonly filtro = signal<Situacao | null>(null);

  protected readonly aplicados = computed(
    () => TRILHA.filter((t) => t.situacao === 'aplicado').length,
  );
  protected readonly percentual = computed(() => Math.round((this.aplicados() / this.total) * 100));

  protected readonly porFase = computed(() => {
    const f = this.filtro();
    return FASES.map((fase) => ({
      ...fase,
      topicos: TRILHA.filter((t) => t.fase === fase.id && (!f || t.situacao === f)),
    })).filter((fase) => fase.topicos.length);
  });
}
