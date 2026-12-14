import { useState } from 'react';
import Cortina from './Cortina.jsx';
import CardServico from './CardServico.jsx';
import LinkWhatsApp from '../LinkWhatsApp.jsx';
import IconeWhatsApp from '../IconeWhatsApp.jsx';
import { SERVICOS } from '../../data/servicos.js';

export default function Servicos() {
  const [aberto, setAberto] = useState(null);
  const alternar = (i) => setAberto((atual) => (atual === i ? null : i));

  return (
    <section id="servicos" className="editorial-bg">
      <div className="editorial-lines" />
      <div className="container">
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
            <IconeWhatsApp /> Falar com a gente no WhatsApp →
          </LinkWhatsApp>
        </div>
      </div>
    </section>
  );
}
