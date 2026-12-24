import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { FOTOS } from '../data/fotos.js';

/* Largura que a foto ocupa na tela. As deitadas são cortadas no card em pé, então precisam de quase o dobro. */
const EM_PE = '(max-width:1099px) 33vw, 18vw';
const DEITADA = '(max-width:1099px) 62vw, 33vw';

/* Trecho da rolagem em que as fotos trocam de lugar. Depois dele, os Planos sobem por cima. */
const TROCA = [0.06, 0.29, 0.52];
/* x: 0 = esquerda, 1 = direita. y: 0 = em cima, 1 = embaixo.
   O movimento é interpolado em números; o CSS transforma em posição (o framer não interpola var()). */
const esquerda = (x) => `calc(3% + ${x} * (94% - var(--foto)))`;
const altura = (y) => `calc(var(--alto) + ${y} * (var(--baixo) - var(--alto)))`;

function useFoto(p, xs, ys, giros) {
  const x = useTransform(p, TROCA, xs);
  const y = useTransform(p, TROCA, ys);
  return {
    left: useTransform(x, esquerda),
    top: useTransform(y, altura),
    rotate: useTransform(p, TROCA, giros),
  };
}
const fixa = (x, y, rotate) => ({ left: esquerda(x), top: altura(y), rotate });

/** Texto parado e as fotos dão a volta, passando por trás das letras. */
export default function Faixa() {
  const ref = useRef(null);
  const parado = useReducedMotion();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const cardapio = useFoto(p, [0, 0.22, 0.5], [0, 0.48, 1], [-8, -18, 5]);
  const sites = useFoto(p, [0.5, 0.78, 1], [1, 0.5, 0], [-5, 14, 7]);
  const sistemas = useFoto(p, [1, 0.5, 0], [0, 0.42, 0], [7, -4, -7]);
  const fotos = [
    ['Cardápio digital', FOTOS.cardapio, DEITADA, cardapio, fixa(0, 0, -8)],
    ['Sites', FOTOS.meuSite, EM_PE, sites, fixa(0.5, 1, -5)],
    ['Sistemas', FOTOS.graficos, DEITADA, sistemas, fixa(1, 0, 7)],
  ];

  return (
    <section id="faixa" className="faixa-grande" ref={ref} aria-label="Do seu negócio para o mundo">
      <div className="faixa-palco">
        <div className="faixa-texto" aria-hidden="true">
          <p>Do seu negócio</p>
          <p className="faixa-azul"><em>para o mundo</em></p>
        </div>
        {fotos.map(([nome, foto, sizes, anima, fixo]) => (
          <motion.figure key={nome} className="faixa-card" style={parado ? fixo : anima}>
            <img alt="" loading="lazy" sizes={sizes} {...foto} />
            <figcaption>{nome}</figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  );
}

