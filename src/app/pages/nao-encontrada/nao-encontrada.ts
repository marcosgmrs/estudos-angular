import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-nao-encontrada',
  imports: [RouterLink],
  template: `
    <div class="pagina-topo">
      <pre class="erro" aria-hidden="true"><span class="p">~</span> cd {{ caminho }}
<span class="e">erro: caminho não encontrado (404)</span></pre>
      <h1>Página não encontrada</h1>
      <p>Este experimento não existe (ou mudou de lugar).</p>
      <a routerLink="/" class="btn btn-primario" style="justify-self: start">Voltar ao início</a>
    </div>
  `,
  styles: `
    .erro {
      padding: 16px 20px;
      border: 1px solid var(--cor-borda);
      border-radius: var(--raio-grande);
      background: var(--cor-fundo-card);
      font-size: 14px;
      white-space: pre-wrap;
      word-break: break-all;
    }
    .p {
      color: var(--cor-destaque);
      font-weight: 700;
    }
    .e {
      color: var(--cor-texto-secundario);
    }
  `,
})
export class NaoEncontrada {
  private readonly router = inject(Router);
  protected readonly caminho =
    this.router.currentNavigation()?.finalUrl?.toString() ?? this.router.url;
}
