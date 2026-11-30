import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { App } from './app';

describe('App (casca do site)', () => {
  beforeEach(async () => {
    // jsdom não implementa <dialog>.showModal(); um substituto simples basta para o teste
    HTMLDialogElement.prototype.showModal ??= function (this: HTMLDialogElement) {
      this.setAttribute('open', '');
    };
    HTMLDialogElement.prototype.close ??= function (this: HTMLDialogElement) {
      this.removeAttribute('open');
    };
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter([]), provideHttpClient()],
    }).compileComponents();
  });

  it('tem "pular para o conteúdo", navegação principal e <main> focável', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('.pular')?.textContent).toContain('Pular para o conteúdo');
    expect(el.querySelector('nav[aria-label="Principal"]')).toBeTruthy();
    expect(el.querySelector('main#conteudo')?.getAttribute('tabindex')).toBe('-1');
  });
});
