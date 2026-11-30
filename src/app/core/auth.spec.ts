import { TestBed } from '@angular/core/testing';
import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter, Router, UrlTree } from '@angular/router';
import { authGuard } from './auth.guard';
import { authInterceptor } from './auth.interceptor';
import { SessaoService } from './sessao.service';

describe('Sessão, guard e interceptor', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideHttpClient(withInterceptors([authInterceptor])),
        provideHttpClientTesting(),
      ],
    });
  });

  const rodarGuard = (url: string) =>
    TestBed.runInInjectionContext(() => authGuard({} as never, { url } as never));

  it('sem sessão, o guard manda para /login lembrando o destino', () => {
    const resultado = rodarGuard('/perfil') as UrlTree;
    expect(TestBed.inject(Router).serializeUrl(resultado)).toBe('/login?voltar=%2Fperfil');
  });

  it('com sessão, o guard libera e a sessão é lembrada no navegador', () => {
    TestBed.inject(SessaoService).entrar('eu@exemplo.com');
    expect(rodarGuard('/perfil')).toBe(true);
    expect(localStorage.getItem('estudos-angular.sessao')).toBe('eu@exemplo.com');
  });

  it('o interceptor põe o token só nas chamadas para a nossa própria origem', () => {
    TestBed.inject(SessaoService).entrar('eu@exemplo.com');
    const http = TestBed.inject(HttpClient);
    const controle = TestBed.inject(HttpTestingController);

    http.get('/api/dados').subscribe();
    http.get('https://api.github.com/users/marcosgmrs').subscribe();

    expect(controle.expectOne('/api/dados').request.headers.get('Authorization')).toBe(
      'Bearer token-de-estudo-123',
    );
    expect(
      controle
        .expectOne('https://api.github.com/users/marcosgmrs')
        .request.headers.has('Authorization'),
    ).toBe(false);
    controle.verify();
  });

  it('sair apaga a sessão', () => {
    const sessao = TestBed.inject(SessaoService);
    sessao.entrar('eu@exemplo.com');
    sessao.sair();
    expect(sessao.logado()).toBe(false);
    expect(localStorage.getItem('estudos-angular.sessao')).toBeNull();
  });
});
