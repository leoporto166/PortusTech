import { useState } from 'react';
import Recolhivel from './Recolhivel.jsx';

/** Perguntas que abrem deslizando, uma de cada vez. A primeira já começa aberta. */
export default function Perguntas({ lista }) {
  const [aberta, setAberta] = useState(0);
  return (
    <div className="faq">
      {lista.map(([pergunta, resposta], i) => (
        <div className="faq-item" key={pergunta}>
          <h3>
            <button type="button" aria-expanded={aberta === i} aria-controls={`resposta-${i}`} onClick={() => setAberta(aberta === i ? null : i)}>
              {pergunta}<i aria-hidden="true" />
            </button>
          </h3>
          <Recolhivel id={`resposta-${i}`} aberto={aberta === i}><p>{resposta}</p></Recolhivel>
        </div>
      ))}
    </div>
  );
}
