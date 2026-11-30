import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { SITE } from './site.config';
import { SessaoService } from './core/sessao.service';
import { TemaService } from './core/tema.service';
import { Acessibilidade } from './layout/acessibilidade/acessibilidade';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, Acessibilidade],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly site = SITE;
  protected readonly tema = inject(TemaService);
  protected readonly sessao = inject(SessaoService);

  // Com <base href="/">, um href="#conteudo" levaria para a home; então o foco vai direto pro <main>
  protected pularParaConteudo(evento: Event) {
    evento.preventDefault();
    document.getElementById('conteudo')?.focus();
  }
}
