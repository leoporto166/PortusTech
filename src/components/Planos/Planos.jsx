import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import PrecoCard from './PrecoCard.jsx';
import SobMedida from './SobMedida.jsx';
import Hospedagem from './Hospedagem.jsx';
import SpotlightShader from './SpotlightShader.jsx';
import { SITES, CARDAPIOS } from '../../data/planos.js';

const ABAS = ['Site', 'Cardápio digital', 'Sob medida'];

function ListaPlanos({ planos }) {
  return (
    <>
      <div className="preco-grid">
        {planos.map((plano) => <PrecoCard key={plano.nome} plano={plano} />)}
      </div>
      <Hospedagem />
    </>
  );
}

export default function Planos() {
  const [aba, setAba] = useState(0);
  const parado = useReducedMotion();
  const paineis = [<ListaPlanos planos={SITES} />, <ListaPlanos planos={CARDAPIOS} />, <SobMedida />];

  return (
    <section id="planos">
      {/* Fundo animado — fica atrás de tudo na seção */}
      <SpotlightShader />

      {/* Conteúdo — z-index 1 para ficar sobre o shader */}
      <div style={{ position: 'relative', zIndex: 1 }}>
        <div className="container">
          <h2 className="titulo-secao">Escolha o que o seu negócio precisa</h2>
          <div className="abas-wrap">
            <div className="abas">
              {ABAS.map((nome, i) => (
                <button key={nome} type="button" className={aba === i ? 'aba ativa' : 'aba'} onClick={() => setAba(i)}>
                  {aba === i && (
                    <motion.span
                      className="aba-marca"
                      layoutId="aba-marca"
                      transition={parado ? { duration: 0 } : { type: 'spring', stiffness: 380, damping: 34 }}
                    />
                  )}
                  <b>{nome}</b>
                </button>
              ))}
            </div>
          </div>
        </div>
        {paineis.map((painel, i) => (
          <div key={ABAS[i]} data-painel={i} className={aba === i ? 'ativo' : undefined}>{painel}</div>
        ))}
      </div>
    </section>
  );
}
