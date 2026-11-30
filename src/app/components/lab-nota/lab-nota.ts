import { Component, input } from '@angular/core';

const REPO = 'https://github.com/marcosgmrs/estudos-angular/blob/main/';

/**
 * "Neste laboratório": cada página diz qual técnica do Angular ela demonstra
 * e aponta para o arquivo onde ela está. É o que faz deste site um caderno de estudos.
 */
@Component({
  selector: 'app-lab-nota',
  template: `
    <aside class="nota" aria-label="Técnica demonstrada nesta página">
      <p class="sobretitulo">// neste laboratório</p>
      <p class="tecnica">{{ tecnica() }}</p>
      <p class="explica"><ng-content /></p>
      <a [href]="repo + arquivo()" target="_blank" rel="noopener noreferrer">
        <code>{{ arquivo() }}</code>
        <span class="visualmente-oculto"> (abre o código no GitHub em nova aba)</span> ↗
      </a>
    </aside>
  `,
  styles: `
    .nota {
      display: grid;
      gap: 6px;
      margin: 0 0 32px;
      padding: 16px 20px;
      border: 1px dashed var(--cor-destaque-borda);
      border-radius: var(--raio-grande);
      background: var(--cor-destaque-suave);
      max-width: 760px;
    }
    .tecnica {
      font-family: var(--fonte-mono);
      font-size: 15px;
      font-weight: 500;
    }
    .explica {
      font-size: 14.5px;
      color: var(--cor-texto-secundario);
    }
    a {
      justify-self: start;
      font-size: 13px;
    }
    code {
      font-size: 13px;
    }
  `,
})
export class LabNota {
  readonly tecnica = input.required<string>();
  readonly arquivo = input.required<string>();
  protected readonly repo = REPO;
}
