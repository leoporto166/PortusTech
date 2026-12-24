import { readFile, readdir, writeFile, rm } from 'node:fs/promises';
import { paginas, render } from '../.ssr/prerender.js';

for (const [nome, arquivo] of Object.entries(paginas)) {
  const caminho = new URL(`../dist/${arquivo}`, import.meta.url);
  const html = await readFile(caminho, 'utf8');
  const vazio = `<div id="root" data-pagina="${nome}"></div>`;
  if (!html.includes(vazio)) throw new Error(`Sem marcador em ${arquivo}`);
  await writeFile(caminho, html.replace(vazio, () => `<div id="root" data-pagina="${nome}">${render(nome)}</div>`));
  console.log('texto gravado em', arquivo);
}

/* Grava o CSS dentro de cada página: sem arquivo à parte para esperar, o celular desenha a tela antes. */
const dist = new URL('../dist/', import.meta.url);
for (const arquivo of (await readdir(dist, { recursive: true })).filter((a) => a.endsWith('.html'))) {
  const caminho = new URL(arquivo.replaceAll('\\', '/'), dist);
  const html = await readFile(caminho, 'utf8');
  const estilos = [...html.matchAll(/<link rel="stylesheet"[^>]* href="\/(assets\/[^"]+\.css)">/g)];
  if (!estilos.length) continue;
  let novo = html;
  for (const [tag, css] of estilos) {
    const texto = await readFile(new URL(css, dist), 'utf8');
    novo = novo.replace(tag, () => `<style>${texto.trim()}</style>`);
  }
  await writeFile(caminho, novo);
  console.log('CSS gravado em', arquivo);
}
await rm(new URL('../.ssr', import.meta.url), { recursive: true, force: true });
