import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, of } from 'rxjs';

export interface GithubUsuario {
  name: string;
  login: string;
  bio: string | null;
  avatar_url: string;
  public_repos: number;
  followers: number;
  following: number;
  html_url: string;
}

export interface GithubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  language: string | null;
  updated_at: string;
  fork: boolean;
}

const API = 'https://api.github.com/users/marcosgmrs';

/**
 * API pública do GitHub. Sem token: o limite é de 60 pedidos por hora por IP,
 * então os erros viram "sem dados" em vez de quebrar a página.
 */
@Injectable({ providedIn: 'root' })
export class GithubService {
  private readonly http = inject(HttpClient);

  usuario() {
    return this.http.get<GithubUsuario>(API).pipe(catchError(() => of(null)));
  }

  repositorios() {
    return this.http
      .get<GithubRepo[]>(`${API}/repos?sort=updated&per_page=100`)
      .pipe(catchError(() => of([] as GithubRepo[])));
  }
}
