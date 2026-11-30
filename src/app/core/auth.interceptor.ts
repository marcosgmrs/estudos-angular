import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { SessaoService } from './sessao.service';

/**
 * Interceptor funcional: põe o cabeçalho Authorization nas chamadas para a NOSSA API.
 * A API pública do GitHub fica de fora: mandar um token inventado para ela seria
 * vazar credencial para terceiros (o mesmo cuidado vale com token de verdade).
 */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = inject(SessaoService).token();
  const terceiro = new URL(req.url, location.origin).origin !== location.origin;
  if (!token || terceiro) return next(req);
  return next(req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }));
};
