import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

export interface Passo {
  rotulo: string;
  link?: string;
}

/**
 * "Você está aqui": Início / Módulos / Módulo 01 / Aula.
 * Cada página passa os próprios passos; o último é a página atual (sem link).
 */
@Component({
  selector: 'app-trilha',
  imports: [RouterLink],
  template: `
    <nav aria-label="Você está aqui" class="nao-imprimir">
      <ol>
        <li><a routerLink="/">Início</a></li>
        @for (p of passos(); track p.rotulo) {
          <li>
            @if (p.link && !$last) {
              <a [routerLink]="p.link">{{ p.rotulo }}</a>
            } @else {
              <span aria-current="page">{{ p.rotulo }}</span>
            }
          </li>
        }
      </ol>
    </nav>
  `,
  styles: `
    ol {
      display: flex;
      flex-wrap: wrap;
      gap: 4px 0;
      list-style: none;
      font-family: var(--fonte-mono);
      font-size: 13px;
      color: var(--cor-texto-secundario);
    }
    li + li::before {
      content: '/';
      margin: 0 10px;
      opacity: 0.5;
    }
    a {
      color: var(--cor-texto-secundario);
    }
    a:hover {
      color: var(--cor-destaque);
    }
    [aria-current] {
      color: var(--cor-texto);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      max-width: 40ch;
      display: inline-block;
      vertical-align: bottom;
    }
  `,
})
export class Trilha {
  readonly passos = input.required<Passo[]>();
}
