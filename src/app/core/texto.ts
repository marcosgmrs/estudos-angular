/** "Repositório" e "repositorio" viram a mesma coisa na busca */
export function normalizar(texto: string): string {
  return texto.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
}
