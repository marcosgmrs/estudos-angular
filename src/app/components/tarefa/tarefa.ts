import { Component, Input, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-tarefa',
  imports: [],
  templateUrl: './tarefa.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './tarefa.css',
})
export class Tarefa {
  @Input() tarefa!: { nome: string; responsavel: string; concluida: boolean };
}
