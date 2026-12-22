import { useId, useState } from 'react';
import Recolhivel from '../Recolhivel.jsx';
import { HOSPEDAGEM_ITENS } from '../../data/planos.js';

export default function Hospedagem() {
  const [aberto, setAberto] = useState(false);
  const id = useId();

  return (
    <div className="hospedagem">
      <div className="hospedagem-topo">
        <div className="hospedagem-info">
          <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#3DB4E0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>
          </svg>
          <div>
            <p className="hospedagem-titulo">Hospedagem e manutenção</p>
            <p className="hospedagem-resumo">HTTPS, monitoramento e até 2 pequenas alterações por mês.</p>
            <button type="button" className="hospedagem-mais" aria-expanded={aberto} aria-controls={id} onClick={() => setAberto(!aberto)}>
              {aberto ? 'Fechar' : 'Ler mais'}
            </button>
          </div>
        </div>
        <p className="hospedagem-preco">R$ 59<small>,99/mês</small></p>
      </div>
      <Recolhivel id={id} aberto={aberto}>
        <div className="hospedagem-detalhe">
          <ul>
            {HOSPEDAGEM_ITENS.map((item) => <li key={item}><span>✓</span>{item}</li>)}
          </ul>
        </div>
      </Recolhivel>
    </div>
  );
}
