import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { GithubService, GithubUsuario } from './github.service';

/** Resolver: a página /sobre só abre com os dados do GitHub já carregados */
export const usuarioResolver: ResolveFn<GithubUsuario | null> = () =>
  inject(GithubService).usuario();
