import * as THREE from 'three';

/* Título gigante no céu: fica entre a cidade (~450 da câmera) e a Lua (650),
   então os prédios e o guindaste passam na frente dele. */
const D = 560;

export function createTitle(camera, aoDesenhar) {
  const material = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, fog: false, depthWrite: false, toneMapped: false });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), material);
  mesh.renderOrder = -4;
  mesh.visible = false;
  camera.add(mesh);

  let t0 = 0, linhas = null, proporcao = 1, baseY = 0, halfH = 1, recuo = 0, entrada = 0, morto = false;

  function desenhar(novas) {
    linhas = novas;
    const F = 400, LH = F * 0.84, M = 40;
    const c = document.createElement('canvas'), g = c.getContext('2d');
    const fonte = `600 ${F}px 'Cormorant Garamond', serif`;
    g.font = fonte;
    const larg = Math.ceil(Math.max(...linhas.map((l) => g.measureText(l).width))) + M * 2;
    c.width = larg; c.height = Math.ceil(LH * linhas.length + M * 2);
    g.font = fonte; g.textAlign = 'center'; g.textBaseline = 'alphabetic';
    const grad = g.createLinearGradient(0, 0, 0, c.height);
    grad.addColorStop(0, '#F3F8F5'); grad.addColorStop(0.55, '#BFE6D3'); grad.addColorStop(1, '#3DB4E0');
    g.fillStyle = grad;
    linhas.forEach((l, i) => g.fillText(l, larg / 2, M + F * 0.68 + i * LH));
    material.map?.dispose();
    const t = new THREE.CanvasTexture(c);
    t.minFilter = THREE.LinearFilter; t.generateMipmaps = false;
    material.map = t; material.needsUpdate = true;
    proporcao = c.height / larg;
    mesh.visible = true;
  }

  function posicionar() {
    const desce = recuo * 0.55 + (1 - entrada) ** 3 * 0.45;
    mesh.position.set(0, baseY - desce * halfH, -D);
  }

  /* Onde as letras começam e terminam na tela (de -1 embaixo a 1 em cima), já no lugar final */
  function letras() {
    if (!linhas) return null;
    const alt = mesh.scale.y / halfH, borda = baseY / halfH + alt / 2;
    return { topo: borda - 0.144 * alt, base: borda - 0.75 * alt };
  }

  let pronto = false;
  function layout() {
    const aspect = camera.aspect, wide = aspect > 1.1;
    if (pronto) {
      const novas = ['PORTUS TECH'];
      if (!linhas || linhas.length !== novas.length) desenhar(novas);
    }
    halfH = D * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const w = 2 * halfH * aspect * (wide ? 0.93 : 0.94), h = w * proporcao;
    mesh.scale.set(w, h, 1);
    baseY = (wide ? 0.80 : 0.79) * halfH - h / 2;
    posicionar();
    aoDesenhar?.(letras());
  }

  const fontes = document.fonts?.load ? document.fonts.load("600 100px 'Cormorant Garamond'").catch(() => {}) : Promise.resolve();
  fontes.then(() => { if (morto) return; pronto = true; layout(); });

  return {
    layout,
    /** Avança a entrada (o título sobe de trás da cidade). */
    tick(dt, imediato) {
      if (!mesh.visible || entrada >= 1) return;
      if (document.getElementById('carregando')?.dataset.aberto === 'nao') return; // espera a tela de carregamento sair
      t0 = t0 || performance.now();
      entrada = imediato ? 1 : Math.min(1, (performance.now() - t0) / 1800);
      material.opacity = 0.93 * Math.min(1, entrada * 1.6);
      posicionar();
    },
    setRecuo(p) { recuo = p; posicionar(); },
    dispose() { morto = true; material.map?.dispose(); material.dispose(); mesh.geometry.dispose(); },
    pronto: fontes,
  };
}
