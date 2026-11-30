import { inject, Injectable } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';

export const NOME_SITE = 'Estudos Angular';

/**
 * Cada rota declara só o próprio título (title: 'Glossário') e a estratégia
 * completa com o nome do site. Padrão da Intranet SEDSODH, centralizado aqui.
 */
@Injectable({ providedIn: 'root' })
export class TituloStrategy extends TitleStrategy {
  private readonly title = inject(Title);

  override updateTitle(snapshot: RouterStateSnapshot): void {
    const titulo = this.buildTitle(snapshot);
    this.title.setTitle(
      titulo ? `${titulo} · ${NOME_SITE}` : `${NOME_SITE} · laboratório e diário de bordo`,
    );
  }
}
