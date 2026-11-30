import { Routes } from '@angular/router';
import { authGuard } from './core/auth.guard';
import { usuarioResolver } from './core/usuario.resolver';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./pages/inicio/inicio').then((m) => m.Inicio) },
  {
    path: 'trilha',
    title: 'Trilha',
    loadComponent: () => import('./pages/trilha/trilha').then((m) => m.Trilha),
  },
  // Endereço antigo da trilha
  { path: 'tarefas', redirectTo: 'trilha' },
  {
    path: 'diario',
    title: 'Diário de bordo',
    loadComponent: () => import('./pages/diario/diario').then((m) => m.Diario),
  },
  {
    path: 'sobre',
    title: 'Sobre',
    // O resolver busca o perfil do GitHub ANTES de a página abrir
    resolve: { usuario: usuarioResolver },
    loadComponent: () => import('./pages/sobre/sobre').then((m) => m.Sobre),
  },
  {
    path: 'login',
    title: 'Entrar',
    loadComponent: () => import('./pages/login/login').then((m) => m.Login),
  },
  {
    path: 'perfil',
    title: 'Perfil',
    // Sem sessão, o guard manda para /login
    canActivate: [authGuard],
    loadComponent: () => import('./pages/perfil/perfil').then((m) => m.Perfil),
  },
  {
    path: '**',
    title: 'Página não encontrada',
    loadComponent: () =>
      import('./pages/nao-encontrada/nao-encontrada').then((m) => m.NaoEncontrada),
  },
];
