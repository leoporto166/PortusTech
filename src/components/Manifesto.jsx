import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

import { FOTOS } from '../data/fotos.js';

const FRASE = 'Todo negócio bom merece ser encontrado. A gente constrói o porto digital onde os seus clientes atracam.';

const PASSOS = [
  ['01', 'Você conta', 'Uma conversa no WhatsApp sobre o seu negócio e o que ele precisa.'],
  ['02', 'A gente constrói', 'Montamos o layout com a cara da sua marca, pensado primeiro para o celular.'],
  ['03', 'Vai ao ar', 'Publicamos o site, o cardápio ou o sistema, pronto para receber clientes.'],
];

function Palavra({ progresso, faixa, children }) {
  const opacity = useTransform(progresso, faixa, [0.14, 1]);
  return <><motion.span style={{ opacity }}>{children}</motion.span>{' '}</>;
}

/** Foto com parallax e uma frase que acende palavra por palavra conforme a página rola. */
export default function Manifesto() {
  const foto = useRef(null);
  const texto = useRef(null);
  const parado = useReducedMotion();
  const { scrollYProgress: pFoto } = useScroll({ target: foto, offset: ['start end', 'end start'] });
  const { scrollYProgress: pTexto } = useScroll({ target: texto, offset: ['start 0.9', 'end 0.55'] });
  const y = useTransform(pFoto, [0, 1], ['-12%', '12%']);
  const palavras = FRASE.split(' ');

  return (
    <section id="manifesto">
      <div className="manifesto-painel">
        <div className="manifesto-foto" ref={foto}>
          <motion.img
            {...FOTOS.telas}
            sizes="(max-width:1099px) 90vw, 46vw"
            alt="Pessoa tocando um tablet entre celulares e tablets com telas verdes"
            loading="lazy"
            style={parado ? undefined : { y }}
          />
          <span className="manifesto-selo">Goiânia, GO · Atendimento online</span>
        </div>
        <div className="manifesto-texto">
          <h2 ref={texto}>
            {parado ? FRASE : palavras.map((p, i) => (
              <Palavra key={i} progresso={pTexto} faixa={[i / palavras.length, (i + 1) / palavras.length]}>{p}</Palavra>
            ))}
          </h2>
          <ol>
            {PASSOS.map(([n, titulo, desc], i) => (
              <motion.li
                key={n}
                initial={parado ? false : { opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                <span>{n}</span>
                <div><h3>{titulo}</h3><p>{desc}</p></div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
