import { Component, ElementRef, inject, signal } from '@angular/core';
import { TamanhoFonte, TemaService } from '../../core/tema.service';

interface OpcaoFonte {
  valor: TamanhoFonte;
  rotulo: string;
  amostra: number;
}

/**
 * Botão com painel de tamanho do texto e alto contraste.
 * Veio do portfólio marc.os (inspirado no A11yMenu do OPI-RJ). Os eventos do
 * documento ficam no `host` do decorator, como pede o guia do Angular.
 */
@Component({
  selector: 'app-acessibilidade',
  templateUrl: './acessibilidade.html',
  styleUrl: './acessibilidade.css',
  host: {
    '(document:click)': 'fecharAoClicarFora($event)',
    '(document:keydown.escape)': 'aberto.set(false)',
  },
})
export class Acessibilidade {
  protected readonly tema = inject(TemaService);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  protected readonly aberto = signal(false);

  protected readonly fontes: OpcaoFonte[] = [
    { valor: 'normal', rotulo: 'Padrão', amostra: 12 },
    { valor: 'grande', rotulo: 'Grande', amostra: 14 },
    { valor: 'muito-grande', rotulo: 'Muito grande', amostra: 16 },
  ];

  protected alternar() {
    this.aberto.update((v) => !v);
  }

  protected fecharAoClicarFora(evento: MouseEvent) {
    if (this.aberto() && !this.host.nativeElement.contains(evento.target as Node)) {
      this.aberto.set(false);
    }
  }
}
