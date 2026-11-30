// Contrato dos dados do laboratório: se o formato regredir, o teste diz o que corrigir.
import { DIARIO } from './diario.data';
import { FASES, SITUACOES, TRILHA } from './trilha.data';

describe('Dados do laboratório', () => {
  it('diário com ids únicos, autor válido e texto', () => {
    const ids = DIARIO.map((m) => m.id);
    expect(new Set(ids).size, 'ids repetidos no diário').toBe(ids.length);
    for (const m of DIARIO) {
      expect(['aluno', 'professor']).toContain(m.autor);
      expect(m.conteudo.trim().length, `mensagem ${m.id} vazia`).toBeGreaterThan(0);
      expect(m.data, `data da mensagem ${m.id}`).toMatch(/^\d{2} de [A-ZÇ][a-zç]+$/);
    }
  });

  it('trilha com ids únicos, fase e situação conhecidas', () => {
    const ids = TRILHA.map((t) => t.id);
    expect(new Set(ids).size, 'ids repetidos na trilha').toBe(ids.length);
    const fases = FASES.map((f) => f.id);
    for (const t of TRILHA) {
      expect(fases, t.titulo).toContain(t.fase);
      expect(Object.keys(SITUACOES), t.titulo).toContain(t.situacao);
    }
    for (const f of fases)
      expect(
        TRILHA.some((t) => t.fase === f),
        `fase ${f} vazia`,
      ).toBe(true);
  });

  it('todo tópico aplicado diz onde foi aplicado (ou é exercício deste laboratório)', () => {
    const semOnde = TRILHA.filter(
      (t) => t.situacao === 'aplicado' && !t.naPratica && t.fase !== 'angular',
    );
    expect(semOnde.map((t) => t.id)).toEqual([]);
  });
});
