import { Component, inject, input } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { LabNota } from '../../components/lab-nota/lab-nota';
import { SessaoService } from '../../core/sessao.service';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, LabNota],
  template: `
    <header class="pagina-topo">
      <span class="sobretitulo">// área de teste</span>
      <h1>Entrar</h1>
      <p>
        Login de mentirinha: qualquer e-mail válido e senha com 6 caracteres funcionam. Nada é
        enviado para lugar nenhum; serve para destravar o guard da página de perfil.
      </p>
    </header>

    <app-lab-nota tecnica="FormGroup + Validators" arquivo="src/app/pages/login/login.ts">
      Formulário reativo: as regras ficam no TypeScript, e o template só mostra os erros. Cada
      mensagem é ligada ao campo por <code>aria-describedby</code>, para leitores de tela.
    </app-lab-nota>

    <form [formGroup]="form" (ngSubmit)="entrar()" class="form" novalidate>
      <div class="campo">
        <label for="email">E-mail</label>
        <input
          id="email"
          type="email"
          formControlName="email"
          autocomplete="email"
          [attr.aria-invalid]="mostrarErro('email')"
          aria-describedby="erro-email"
        />
        <p id="erro-email" class="erro" aria-live="polite">
          @if (mostrarErro('email')) {
            Digite um e-mail válido.
          }
        </p>
      </div>
      <div class="campo">
        <label for="senha">Senha</label>
        <input
          id="senha"
          type="password"
          formControlName="senha"
          autocomplete="current-password"
          [attr.aria-invalid]="mostrarErro('senha')"
          aria-describedby="erro-senha"
        />
        <p id="erro-senha" class="erro" aria-live="polite">
          @if (mostrarErro('senha')) {
            A senha precisa de pelo menos 6 caracteres.
          }
        </p>
      </div>
      <button type="submit" class="btn btn-primario">Entrar</button>
    </form>
  `,
  styles: `
    .form {
      display: grid;
      gap: 18px;
      max-width: 420px;
    }
    .campo {
      display: grid;
      gap: 6px;
    }
    label {
      font-weight: 500;
    }
    input {
      min-height: 44px;
      padding: 0 12px;
      border: 1px solid var(--cor-borda-forte);
      border-radius: var(--raio);
      background: var(--cor-fundo-card);
    }
    input:focus-visible {
      border-color: var(--cor-destaque);
    }
    input[aria-invalid='true'] {
      border-color: #f87171;
    }
    .erro {
      min-height: 1.3em;
      font-size: 14px;
      color: #f87171;
    }
    :host-context([data-tema='claro']) .erro,
    :host-context([data-tema='claro']) input[aria-invalid='true'] {
      color: #b91c1c;
      border-color: #b91c1c;
    }
    button {
      justify-self: start;
    }
  `,
})
export class Login {
  private readonly sessao = inject(SessaoService);
  private readonly router = inject(Router);

  /** ?voltar= colocado pelo guard: depois de entrar, volta para onde a pessoa queria ir */
  readonly voltar = input<string>();

  protected readonly form = new FormGroup({
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email],
    }),
    senha: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(6)],
    }),
  });

  protected mostrarErro(campo: 'email' | 'senha'): boolean {
    const c = this.form.controls[campo];
    return c.invalid && (c.touched || c.dirty);
  }

  protected entrar() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.sessao.entrar(this.form.controls.email.value);
    this.router.navigateByUrl(this.voltar() ?? '/perfil');
  }
}
