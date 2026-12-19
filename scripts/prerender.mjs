import { readFile, writeFile, rm } from 'node:fs/promises';
import { paginas, render } from '../.ssr/prerender.js';

for (const [nome, arquivo] of Object.entries(paginas)) {
  const caminho = new URL(`../dist/${arquivo}`, import.meta.url);
  const html = await readFile(caminho, 'utf8');
  const vazio = `<div id="root" data-pagina="${nome}"></div>`;
  if (!html.includes(vazio)) throw new Error(`Sem marcador em ${arquivo}`);
  await writeFile(caminho, html.replace(vazio, () => `<div id="root" data-pagina="${nome}">${render(nome)}</div>`));
  console.log('texto gravado em', arquivo);
}
await rm(new URL('../.ssr', import.meta.url), { recursive: true, force: true });
