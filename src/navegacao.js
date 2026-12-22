/* Rolagem com inércia e barra lateral própria. Vale para todas as páginas do site.
   Só roda no navegador: é chamado pelos arquivos de entrada, nunca pelos componentes. */
import Lenis from 'lenis';
import './styles/navegacao.css';

const TEMPO_VISIVEL = 900; // ms que a barra continua na tela depois da última rolagem

export function iniciarNavegacao() {
  /* No toque o celular já tem inércia própria; o Lenis cuida só da roda do mouse e dos links.
     Quem pede menos movimento no sistema continua com a rolagem normal. */
  const lenis = new Lenis({ autoRaf: true, lerp: 0.1, allowNestedScroll: true });
  ligarAncoras(lenis);
  criarBarra(lenis);
}

/** Links "#secao" deslizam até a seção; "#topo" volta ao início da página. */
function ligarAncoras(lenis) {
  const irPara = (id, opcoes) => {
    if (id === 'topo') { lenis.scrollTo(0, opcoes); return true; }
    const alvo = id && document.getElementById(id);
    if (!alvo) return false;
    /* posição medida na hora: a guardada pelo Lenis fica velha quando a janela muda de tamanho */
    lenis.resize();
    const folga = parseFloat(getComputedStyle(alvo).scrollMarginTop) || 0;
    lenis.scrollTo(alvo.getBoundingClientRect().top + window.scrollY - folga, opcoes);
    /* quem navega pelo teclado continua a partir da seção */
    alvo.setAttribute('tabindex', '-1');
    alvo.focus({ preventScroll: true });
    return true;
  };

  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const link = e.target.closest?.('a[href^="#"]');
    if (!link) return;
    const id = link.getAttribute('href').slice(1);
    if (!irPara(id, { duration: 1.2 })) return;
    e.preventDefault();
    const endereco = id === 'topo' ? location.pathname + location.search : `#${id}`;
    if (location.hash !== (id === 'topo' ? '' : `#${id}`)) history.pushState(null, '', endereco);
  });

  /* Quem chega de outra página em "/#planos": o React remonta a página e o navegador perde a posição */
  const id = location.hash.slice(1);
  if (id && id !== 'topo') {
    const posicionar = () => irPara(id, { immediate: true, force: true });
    if (document.readyState === 'complete') requestAnimationFrame(posicionar);
    else window.addEventListener('load', posicionar, { once: true });
  }
}

/** Barra fina na cor do site. Aparece ao rolar ou ao encostar o mouse na borda, e pode ser arrastada. */
function criarBarra(lenis) {
  const raiz = document.documentElement;
  const barra = document.createElement('div');
  barra.className = 'barra-rolagem';
  barra.setAttribute('aria-hidden', 'true');
  const polegar = document.createElement('i');
  barra.append(polegar);
  document.body.append(barra);

  let espera = 0;
  let arrasto = null; // distância entre o ponto agarrado e o topo do polegar

  const medir = () => {
    const pista = barra.clientHeight;
    const maximo = raiz.scrollHeight - window.innerHeight;
    const tamanho = Math.max(44, (pista * window.innerHeight) / raiz.scrollHeight);
    return { pista, maximo, tamanho };
  };
  const desenhar = () => {
    const { pista, maximo, tamanho } = medir();
    barra.hidden = maximo <= 1;
    if (barra.hidden) return;
    const parte = Math.min(1, Math.max(0, window.scrollY / maximo));
    polegar.style.height = `${tamanho}px`;
    polegar.style.transform = `translateY(${parte * (pista - tamanho)}px)`;
  };
  const mostrar = () => {
    barra.classList.add('visivel');
    clearTimeout(espera);
    espera = setTimeout(() => { if (arrasto === null) barra.classList.remove('visivel'); }, TEMPO_VISIVEL);
  };

  window.addEventListener('scroll', () => { desenhar(); mostrar(); }, { passive: true });
  window.addEventListener('resize', desenhar);
  new ResizeObserver(desenhar).observe(document.body);

  barra.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    e.preventDefault();
    const caixa = polegar.getBoundingClientRect();
    const noPolegar = e.clientY >= caixa.top && e.clientY <= caixa.bottom;
    arrasto = noPolegar ? e.clientY - caixa.top : caixa.height / 2;
    barra.setPointerCapture(e.pointerId);
    barra.classList.add('arrastando');
    if (!noPolegar) mover(e);
  });
  const mover = (e) => {
    if (arrasto === null) return;
    const { pista, maximo, tamanho } = medir();
    const parte = (e.clientY - barra.getBoundingClientRect().top - arrasto) / (pista - tamanho);
    lenis.scrollTo(Math.min(1, Math.max(0, parte)) * maximo, { immediate: true });
  };
  const soltar = () => {
    if (arrasto === null) return;
    arrasto = null;
    barra.classList.remove('arrastando');
    mostrar();
  };
  barra.addEventListener('pointermove', mover);
  barra.addEventListener('pointerup', soltar);
  barra.addEventListener('pointercancel', soltar);
  desenhar();
}
