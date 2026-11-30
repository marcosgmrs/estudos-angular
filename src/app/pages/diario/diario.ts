import { Component } from '@angular/core';
import { LabNota } from '../../components/lab-nota/lab-nota';
import { DIARIO } from '../../dados/diario.data';

@Component({
  selector: 'app-diario',
  imports: [LabNota],
  template: `
    <header class="pagina-topo">
      <span class="sobretitulo">// março e abril de 2026</span>
      <h1>Diário de bordo</h1>
      <p>
        A conversa das aulas, como aconteceu: eu (o aluno) e a IA fazendo o papel de professor
        didático. Do primeiro <code>pwd</code> no terminal aos formulários reativos.
      </p>
    </header>

    <app-lab-nota tecnica="@for com track + dados estáticos" arquivo="src/app/dados/diario.data.ts">
      As mensagens ficam num arquivo de dados puro, sem serviço nem HTTP. O
      <code>track m.id</code> deixa o Angular reaproveitar cada balão em vez de redesenhar a lista.
    </app-lab-nota>

    <ol class="conversa">
      @for (m of mensagens; track m.id; let i = $index) {
        @if (i === 0 || mensagens[i - 1].data !== m.data) {
          <li class="dia" aria-hidden="true">{{ m.data }}</li>
        }
        <li class="balao" [class.aluno]="m.autor === 'aluno'">
          <p class="quem">
            <span>{{ m.autor === 'aluno' ? 'Marcos' : 'Professor (IA)' }}</span>
            @if (m.aula) {
              <span class="aula">{{ m.aula }}</span>
            }
            <span class="visualmente-oculto">, {{ m.data }}</span>
          </p>
          <p class="texto">{{ m.conteudo }}</p>
        </li>
      }
    </ol>
  `,
  styles: `
    .conversa {
      display: grid;
      gap: 12px;
      max-width: 760px;
      list-style: none;
    }
    .dia {
      justify-self: center;
      margin: 18px 0 4px;
      padding: 2px 12px;
      border: 1px solid var(--cor-borda);
      border-radius: 999px;
      font-family: var(--fonte-mono);
      font-size: 12px;
      color: var(--cor-texto-secundario);
    }
    .balao {
      display: grid;
      gap: 6px;
      max-width: 88%;
      padding: 14px 16px;
      border: 1px solid var(--cor-borda);
      border-radius: 4px 14px 14px 14px;
      background: var(--cor-fundo-card);
    }
    .aluno {
      justify-self: end;
      border-color: var(--cor-destaque-borda);
      border-radius: 14px 4px 14px 14px;
      background: var(--cor-destaque-suave);
    }
    .quem {
      display: flex;
      flex-wrap: wrap;
      gap: 4px 10px;
      font-family: var(--fonte-mono);
      font-size: 12px;
      color: var(--cor-texto-secundario);
    }
    .aluno .quem span:first-child {
      color: var(--cor-destaque);
    }
    .aula {
      color: var(--cor-texto);
    }
    .texto {
      white-space: pre-line;
      font-size: 15.5px;
    }
    @media (max-width: 560px) {
      .balao {
        max-width: 100%;
      }
    }
  `,
})
export class Diario {
  protected readonly mensagens = DIARIO;
}
