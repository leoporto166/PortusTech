import { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import Cortina from './Cortina.jsx';
import CardServico from './CardServico.jsx';
import LinkWhatsApp from '../LinkWhatsApp.jsx';
import IconeWhatsApp from '../IconeWhatsApp.jsx';
import { SERVICOS } from '../../data/servicos.js';

export default function Servicos() {
  const [aberto, setAberto] = useState(null);
  const ref = useRef(null);
  const parado = useReducedMotion();
  /* A seção escura sobe mais devagar, como se estivesse por baixo do painel verde */
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start start'] });
  const y = useTransform(scrollYProgress, [0, 1], [-200, 0]);
  const alternar = (i) => setAberto((atual) => (atual === i ? null : i));

  return (
    <section id="servicos" className="editorial-bg" ref={ref}>
      <div className="editorial-lines" />
      <motion.div className="container" style={parado ? undefined : { y }}>
        <h2 className="titulo-secao">
          Presença digital sob medida <span className="destaque-texto">para qualquer negócio</span>
        </h2>
        <Cortina>
          <div className={aberto === null ? 'cards-grid' : `cards-grid expandido-${aberto}`}>
            {SERVICOS.map((servico, i) => (
              <CardServico
                key={servico.titulo}
                servico={servico}
                ativo={aberto === i}
                onAlternar={() => alternar(i)}
                onFechar={() => setAberto(null)}
              />
            ))}
          </div>
        </Cortina>
        <div className="servicos-cta">
          <LinkWhatsApp className="btn-orcamento" mensagem="Olá, vim pelo site da Portus Tech e quero um orçamento.">
            <IconeWhatsApp /> Falar no WhatsApp →
          </LinkWhatsApp>
        </div>
      </motion.div>
    </section>
  );
}
