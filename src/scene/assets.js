/* O Vite copia os arquivos de assets/ para o build e devolve o endereço final de cada um. */
import containerUrl from '../../assets/container.glb?url';
import moonUrl from '../../assets/moon.jpg?url';
import predioUrl from '../../assets/predio.glb?url';
import shipUrl from '../../assets/ship.glb?url';
import smokeUrl from '../../assets/smoke.png?url';
import treeUrl from '../../assets/tree.obj?url';
import truckUrl from '../../assets/truck.glb?url';

export const ASSETS = {
  'container.glb': containerUrl,
  'moon.jpg': moonUrl,
  'predio.glb': predioUrl,
  'ship.glb': shipUrl,
  'smoke.png': smokeUrl,
  'tree.obj': treeUrl,
  'truck.glb': truckUrl,
};
