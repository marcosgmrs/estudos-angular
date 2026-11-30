import { computed, Injectable, signal } from '@angular/core';

const CHAVE = 'estudos-angular.sessao';

function lerSalvo(): string | null {
  try {
    return localStorage.getItem(CHAVE);
  } catch {
    return null;
  }
}

/**
 * Login de mentirinha, só para estudar guards e interceptors.
 * Não há servidor: o "token" é fixo e fica no navegador.
 * (Na Intranet SEDSODH o login é de verdade: Active Directory + JWT no NestJS.)
 */
@Injectable({ providedIn: 'root' })
export class SessaoService {
  readonly email = signal<string | null>(lerSalvo());
  readonly logado = computed(() => this.email() !== null);
  readonly token = computed(() => (this.logado() ? 'token-de-estudo-123' : null));

  entrar(email: string) {
    this.email.set(email);
    try {
      localStorage.setItem(CHAVE, email);
    } catch {
      /* navegação privada: vale só nesta aba */
    }
  }

  sair() {
    this.email.set(null);
    try {
      localStorage.removeItem(CHAVE);
    } catch {
      /* sem armazenamento */
    }
  }
}
