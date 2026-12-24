import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import LinkWhatsApp from './LinkWhatsApp.jsx';
import IconeWhatsApp from './IconeWhatsApp.jsx';
import { MSG_ORCAMENTO } from '../data/contato.js';
import { FOTOS } from '../data/fotos.js';

export default function Contato() {
  const ref = useRef(null);
  const parado = useReducedMotion();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start end', 'end end'] });
  const scale = useTransform(p, [0, 1], [0.9, 1]);
  const y = useTransform(p, [0, 1], ['-14%', '0%']);

  return (
    <section id="contato" ref={ref}>
      <motion.div className="contato-painel" style={parado ? undefined : { scale }}>
        <motion.img
          {...FOTOS.navio}
          sizes="(max-width:1099px) 1076px, 100vw"
          alt=""
          loading="lazy"
          style={parado ? undefined : { y }}
        />
        <div className="contato-conteudo">
          <h2>Pronto para colocar seu negócio no <em>porto certo?</em></h2>
            <LinkWhatsApp className="btn-contato" mensagem={MSG_ORCAMENTO}>
              <IconeWhatsApp tamanho={16} />Falar no WhatsApp
            </LinkWhatsApp>
        </div>
      </motion.div>
    </section>
  );
}
