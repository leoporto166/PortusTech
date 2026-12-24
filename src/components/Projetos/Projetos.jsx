import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PROJETOS } from '../../data/projetos.js';

// Tamanho do card por faixa de largura de tela — o card da frente fica bem
// grande em telas maiores (PC/tablet), ocupando boa parte do palco.
const FAIXAS = [
  { min: 1200, w: 580, h: 490 },
  { min: 900,  w: 520, h: 460 },
  { min: 700,  w: 460, h: 320 },
  { min: 480,  w: 400, h: 310 },
  { min: 0,    w: 360, h: 300 },
];

function tamanhoAtual(largura) {
  const faixa = FAIXAS.find(f => largura >= f.min) || FAIXAS[FAIXAS.length - 1];
  // no celular o card ocupa quase a tela toda
  const w = Math.min(faixa.w, largura - 36);
  return { cardW: w, cardH: faixa.h, step: Math.round(w * 0.48) };
}

/** Recalcula o tamanho do card conforme a largura da janela */
function useTamanhoCard() {
  /* Começa igual ao HTML gravado no build (1200) e se ajusta assim que a página monta */
  const [tamanho, setTamanho] = useState(() => tamanhoAtual(1200));
  useEffect(() => {
    setTamanho(tamanhoAtual(window.innerWidth));
    let frame;
    const aoRedimensionar = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setTamanho(tamanhoAtual(window.innerWidth)));
    };
    window.addEventListener('resize', aoRedimensionar);
    return () => {
      window.removeEventListener('resize', aoRedimensionar);
      cancelAnimationFrame(frame);
    };
  }, []);
  return tamanho;
}

/** Ícone de seta */
function Seta({ dir }) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      {dir === 'esq'
        ? <path d="M13 4L7 10L13 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        : <path d="M7 4L13 10L7 16"  stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      }
    </svg>
  );
}

/** Tag colorida no card */
function TagBadge({ texto }) {
  return <span className="proj-tag">{texto}</span>;
}

/** Ícone genérico de projeto (placeholder enquanto não há imagem) */
function PlaceholderImg({ cor, titulo }) {
  return (
    <div className="proj-placeholder" style={{ background: `${cor}22`, borderColor: `${cor}44` }}>
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <rect x="6" y="10" width="36" height="28" rx="4" stroke={cor} strokeWidth="2.5"/>
        <path d="M6 18h36" stroke={cor} strokeWidth="2" strokeOpacity=".5"/>
        <circle cx="12" cy="14" r="2" fill={cor} fillOpacity=".6"/>
        <circle cx="18" cy="14" r="2" fill={cor} fillOpacity=".6"/>
      </svg>
      <span className="proj-placeholder-txt" style={{ color: cor }}>Em breve</span>
    </div>
  );
}

/** Print do site ou, se ainda não houver, o ícone genérico */
function Capa({ projeto }) {
  if (!projeto.imagem) return <PlaceholderImg cor={projeto.cor} titulo={projeto.titulo} />;
  return <img className="proj-foto" loading="lazy" sizes="(max-width:700px) 92vw, 610px" {...projeto.imagem} alt={`Página inicial do site ${projeto.titulo}`} draggable="false" />;
}

/** Modal que abre ao clicar num card */
function Modal({ projeto, onFechar }) {
  return (
    <motion.div
      className="proj-modal-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onFechar}
    >
      <motion.div
        className="proj-modal"
        initial={{ scale: 0.85, opacity: 0, y: 32 }}
        animate={{ scale: 1,    opacity: 1, y: 0  }}
        exit={{    scale: 0.85, opacity: 0, y: 32  }}
        transition={{ type: 'spring', stiffness: 320, damping: 28 }}
        onClick={e => e.stopPropagation()}
      >
        <button className="proj-modal-fechar" onClick={onFechar} aria-label="Fechar">✕</button>
        <Capa projeto={projeto} />
        <div className="proj-modal-corpo">
          <TagBadge texto={projeto.tag} />
          <h3 className="proj-modal-titulo">{projeto.titulo}</h3>
          <p  className="proj-modal-desc">{projeto.descricao}</p>
          {projeto.url && (
            <a className="proj-modal-btn" href={projeto.url} target="_blank" rel="noopener noreferrer">
              Ver projeto ao vivo →
            </a>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

/** Card individual com efeito de perspectiva baseado na posição */
function Card({ projeto, offset, total, onClick, cardW, cardH, step }) {
  // offset: posição relativa ao centro (−2, −1, 0, 1, 2 …)
  const absOff  = Math.abs(offset);
  const rot     = offset * 6;
  const tx      = offset * step;
  const scale   = absOff === 0 ? 1 : 1 - absOff * 0.1;
  // Central: cor chapada, 100% opaco. Lados: visíveis mas escurecidos, nunca somem.
  const opacity = absOff === 0 ? 1 : absOff === 1 ? 0.6 : 0.35;
  const zIndex  = total - absOff;

  return (
    <motion.div
      className="proj-card"
      style={{ width: cardW, height: cardH, zIndex, cursor: 'pointer' }}
      animate={{ x: tx, rotateY: rot, scale, opacity }}
      transition={{ type: 'spring', stiffness: 260, damping: 28 }}
      onClick={onClick}
      whileHover={{ scale: scale * 1.03 }}
    >
      <Capa projeto={projeto} />
      <div className="proj-card-info">
        <TagBadge texto={projeto.tag} />
        <h3 className="proj-card-titulo">{projeto.titulo}</h3>
        <p  className="proj-card-desc">{projeto.descricao}</p>
        {offset === 0 && (
          <span className="proj-card-hint">{projeto.url ? 'Visitar o site ↗' : 'Clique para ver detalhes'}</span>
        )}
      </div>
      {/* Projeto publicado: o card da frente inteiro é um link para o site, em outra aba */}
      {offset === 0 && projeto.url && (
        <a
          className="proj-card-link"
          href={projeto.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visitar o site ${projeto.titulo} (abre em outra aba)`}
          onClick={e => e.stopPropagation()}
        />
      )}
    </motion.div>
  );
}

export default function Projetos() {
  const [ativo, setAtivo] = useState(0);
  const [modal, setModal] = useState(null);
  const { cardW, cardH, step } = useTamanhoCard();
  const total = PROJETOS.length;

  const ir = dir => setAtivo(a => (a + dir + total) % total);

  const sozinho = total === 1;

  // calcula quais cards renderizar (centro ± 2), sem repetir projeto quando há menos de 5
  const visiveis = [-2, -1, 0, 1, 2].filter(off => off > -total / 2 && off <= total / 2).map(off => ({
    offset: off,
    idx:    ((ativo + off) % total + total) % total,
  }));

  return (
    <section id="projetos">
      <div className="container">
        <h2 className="titulo-secao">
          Projetos que <span className="destaque-texto">entregamos</span>
        </h2>
        <p className="proj-subtitulo">
          Cada entrega com cuidado, prazo e resultado. Clique para conhecer.
        </p>
      </div>

      {/* Palco do carrossel */}
      <div className={sozinho ? 'proj-palco sozinho' : 'proj-palco'}>
        <div className="proj-trilho" style={{ perspective: 900 }}>
          {visiveis.map(({ offset, idx }) => (
            <Card
              key={PROJETOS[idx].id}
              projeto={PROJETOS[idx]}
              offset={offset}
              total={total}
              cardW={sozinho ? undefined : cardW}
              cardH={sozinho ? undefined : cardH}
              step={step}
              onClick={() => {
                if (offset === 0) setModal(PROJETOS[idx]);
                else ir(offset > 0 ? 1 : -1);
              }}
            />
          ))}
        </div>
      </div>

      {/* Controles */}
      {!sozinho && <div className="proj-controles">
        <button className="proj-seta" onClick={() => ir(-1)} aria-label="Anterior">
          <Seta dir="esq" />
        </button>

        <div className="proj-bolinhas">
          {PROJETOS.map((p, i) => (
            <button
              key={p.id}
              className={`proj-bolinha${i === ativo ? ' ativa' : ''}`}
              onClick={() => setAtivo(i)}
              aria-label={`Projeto ${i + 1}`}
            />
          ))}
        </div>

        <button className="proj-seta" onClick={() => ir(1)} aria-label="Próximo">
          <Seta dir="dir" />
        </button>
      </div>}

      {/* Modal */}
      <AnimatePresence>
        {modal && <Modal projeto={modal} onFechar={() => setModal(null)} />}
      </AnimatePresence>
    </section>
  );
}
