import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { SessaoService } from './sessao.service';

/**
 * Guard funcional: sem sessão, manda para /login guardando de onde a pessoa veio.
 * Devolver um UrlTree (em vez de navigate() + false) deixa o Router cuidar do redirecionamento.
 */
export const authGuard: CanActivateFn = (_rota, estado) =>
  inject(SessaoService).logado() ||
  inject(Router).createUrlTree(['/login'], { queryParams: { voltar: estado.url } });
