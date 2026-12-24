/* O Vite copia os arquivos de assets/ para o build e devolve o endereço final de cada um.
   Navio, prédio e caminhão vão comprimidos (.glb.gz); os .glb ao lado são os originais e não entram no site. */
import containerUrl from '../../assets/container.glb?url';
import moonUrl from '../../assets/moon.jpg?url';
import predioUrl from '../../assets/predio.glb.gz?url';
import shipUrl from '../../assets/ship.glb.gz?url';
import smokeUrl from '../../assets/smoke.png?url';
import treeUrl from '../../assets/tree.obj?url';
import truckUrl from '../../assets/truck.glb.gz?url';

export const ASSETS = {
  'container.glb': containerUrl,
  'moon.jpg': moonUrl,
  'predio.glb': predioUrl,
  'ship.glb': shipUrl,
  'smoke.png': smokeUrl,
  'tree.obj': treeUrl,
  'truck.glb': truckUrl,
};

/* Começa a baixar os modelos junto com a página, sem esperar o three.js chegar. */
const downloads = {};
async function descompactar(buf) {
  const b = new Uint8Array(buf);
  if (b[0] !== 0x1f || b[1] !== 0x8b) return buf; // não está em gzip (ou o servidor já abriu)
  if (window.DecompressionStream) {
    return new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  }
  const { gunzipSync } = await import('three/examples/jsm/libs/fflate.module.js');
  return gunzipSync(b).slice().buffer;
}
export function baixar(nome) {
  if (!downloads[nome]) {
    downloads[nome] = fetch(ASSETS[nome])
      .then((r) => { if (!r.ok) throw new Error(nome + ': ' + r.status); return r.arrayBuffer(); })
      .then(descompactar);
    downloads[nome].catch(() => { delete downloads[nome]; });
  }
  return downloads[nome];
}
/* Sem placa de vídeo a cena 3D não abre, então não vale baixar os modelos. */
let placaDeVideo;
export function temPlacaDeVideo() {
  if (placaDeVideo === undefined) placaDeVideo = testarPlaca();
  return placaDeVideo;
}
function testarPlaca() {
  const opcoes = { failIfMajorPerformanceCaveat: true };
  const tela = document.createElement('canvas');
  const gl = tela.getContext('webgl2', opcoes) || tela.getContext('webgl', opcoes);
  gl?.getExtension('WEBGL_lose_context')?.loseContext();
  return Boolean(gl);
}
export function adiantarDownloads() {
  if (!temPlacaDeVideo()) return;
  ['ship.glb', 'predio.glb', 'truck.glb', 'container.glb', 'tree.obj'].forEach(baixar);
}
