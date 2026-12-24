import { useEffect, useRef, useState } from 'react';
import { DEPOIMENTOS } from '../../data/depoimentos.js';

function CardDepoimento({ d, selecionado, onClick }) {
  return (
    <div
      className={selecionado ? 'dep-card selecionado' : 'dep-card'}
      role="button"
      tabIndex={0}
      aria-pressed={selecionado}
      onClick={onClick}
      onKeyDown={(e) => e.key === 'Enter' && onClick(e)}
    >
      <p className="dep-texto">"{d.texto}"</p>
      <div className="dep-autor">
        {d.foto
          ? <img className="dep-avatar" src={d.foto} alt="" width="120" height="120" />
          : <div className="dep-avatar" style={{ background: d.cor }}>{d.avatar}</div>}
        <div>
          <p className="dep-nome">{d.nome}</p>
          {d.cargo && <p className="dep-cargo">{d.cargo}</p>}
        </div>
      </div>
    </div>
  );
}

/** Duplica a lista para o loop infinito ser perfeito. */
const LISTA = [...DEPOIMENTOS, ...DEPOIMENTOS];

/** Freia e retoma o carrossel aos poucos, sem tranco. */
function useVelocidade(trilho, parado) {
  useEffect(() => {
    const animacao = trilho.current?.getAnimations?.()[0];
    if (!animacao) return;
    const inicio = performance.now();
    const de = animacao.playbackRate;
    const para = parado ? 0 : 1;
    let quadro = requestAnimationFrame(function passo(agora) {
      const t = Math.max(0, Math.min(1, (agora - inicio) / 500));
      animacao.updatePlaybackRate(de + (para - de) * t);
      if (t < 1) quadro = requestAnimationFrame(passo);
    });
    return () => cancelAnimationFrame(quadro);
  }, [trilho, parado]);
}

/** Desliza o trilho até o card ficar no meio da tela. O loop dá a volta sem salto. */
function centralizar(trilho, card) {
  const animacao = trilho.getAnimations?.()[0];
  if (!animacao) return () => {};
  animacao.playbackRate = 0;

  const area = trilho.parentElement.getBoundingClientRect();
  const caixa = card.getBoundingClientRect();
  const desvio = area.left + area.width / 2 - (caixa.left + caixa.width / 2);

  const { duration } = animacao.effect.getTiming();
  const volta = trilho.offsetWidth / 2; // largura de uma lista = uma volta completa
  const de = animacao.currentTime;
  const mover = (-desvio / volta) * duration;
  const inicio = performance.now();

  let quadro = requestAnimationFrame(function passo(agora) {
    const t = Math.max(0, Math.min(1, (agora - inicio) / 450));
    const suave = 1 - (1 - t) ** 3;
    animacao.currentTime = (((de + mover * suave) % duration) + duration) % duration;
    if (t < 1) quadro = requestAnimationFrame(passo);
  });
  return () => cancelAnimationFrame(quadro);
}

export default function Depoimentos() {
  const trilho = useRef(null);
  const [mouseEmCima, setMouseEmCima] = useState(false);
  const [selecionado, setSelecionado] = useState(null); // posição em DEPOIMENTOS
  const cancelar = useRef(() => {});
  useVelocidade(trilho, mouseEmCima || selecionado !== null);

  const soltar = () => {
    cancelar.current();
    setSelecionado(null);
    setMouseEmCima(false);
  };

  const alternar = (indice, card) => {
    if (indice === selecionado) return soltar();
    cancelar.current();
    cancelar.current = centralizar(trilho.current, card);
    setSelecionado(indice);
  };

  /* Toque fora dos cards (ou Esc) volta a rodar. Arrastar para rolar a página não conta. */
  useEffect(() => {
    if (selecionado === null) return;
    let inicio = null;
    const aoApertar = (e) => { inicio = { x: e.clientX, y: e.clientY }; };
    const aoSoltar = (e) => {
      const tocou = inicio && Math.hypot(e.clientX - inicio.x, e.clientY - inicio.y) < 10;
      if (tocou && !e.target.closest('.dep-card')) soltar();
    };
    const aoTeclar = (e) => e.key === 'Escape' && soltar();
    document.addEventListener('pointerdown', aoApertar);
    document.addEventListener('pointerup', aoSoltar);
    window.addEventListener('keydown', aoTeclar);
    return () => {
      document.removeEventListener('pointerdown', aoApertar);
      document.removeEventListener('pointerup', aoSoltar);
      window.removeEventListener('keydown', aoTeclar);
    };
  }, [selecionado]);

  useEffect(() => () => cancelar.current(), []);

  /* Só o mouse pausa ao passar por cima; no toque, o "hover" ficava preso. */
  const passarMouse = (dentro) => (e) => e.pointerType === 'mouse' && setMouseEmCima(dentro);

  return (
    <section id="depoimentos">
      <div className="container">
        <h2 className="titulo-secao">
          O que nossos clientes <span className="destaque-texto">estão dizendo</span>
        </h2>
      </div>
      <div className="dep-trilho-wrap">
        {/* Fade lateral bem suave — só 48px nas bordas */}
        <div className="dep-fade-esq" />
        <div className="dep-fade-dir" />
        <div
          className="dep-trilho"
          ref={trilho}
          onPointerEnter={passarMouse(true)}
          onPointerLeave={passarMouse(false)}
        >
          {LISTA.map((d, i) => (
            <CardDepoimento
              key={i}
              d={d}
              selecionado={selecionado === i % DEPOIMENTOS.length}
              onClick={(e) => alternar(i % DEPOIMENTOS.length, e.currentTarget)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
