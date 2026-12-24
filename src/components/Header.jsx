import { useEffect, useState } from 'react';
import logoNavio from '../../assets/logo-navio-verde-240.webp';
import LinkWhatsApp from './LinkWhatsApp.jsx';
import IconeWhatsApp from './IconeWhatsApp.jsx';
import { MSG_ORCAMENTO } from '../data/contato.js';

const SECOES = [
  { id: 'servicos', nome: 'Serviços' },
  { id: 'planos', nome: 'Planos' },
  { id: 'projetos', nome: 'Projetos' },
  { id: 'depoimentos', nome: 'Clientes' },
  { id: 'contato', nome: 'Contato' },
];

export default function Header() {
  const [rolou, setRolou] = useState(false);
  const [escondido, setEscondido] = useState(false);

  useEffect(() => {
    let ultimo = window.scrollY;
    let parou = 0;
    const aoRolar = () => {
      const y = window.scrollY;
      setRolou(y > 24);
      clearTimeout(parou);
      parou = setTimeout(() => setEscondido(false), 250); // parou de rolar: o header volta
      if (y < 120) setEscondido(false);
      else if (Math.abs(y - ultimo) < 8) return; // ignora tremidas do dedo
      else setEscondido(y > ultimo);
      ultimo = y;
    };
    aoRolar();
    window.addEventListener('scroll', aoRolar, { passive: true });
    return () => {
      clearTimeout(parou);
      window.removeEventListener('scroll', aoRolar);
    };
  }, []);

  return (
    <header className={`topbar${rolou ? ' rolou' : ''}${escondido ? ' escondido' : ''}`}>
      <a className="logo" href="#topo" aria-label="Portus Tech, voltar ao topo"><img src={logoNavio} alt="" width="240" height="160" />
      </a>
      <nav className="menu" aria-label="Seções">
        {SECOES.map(({ id, nome }) => <a key={id} href={`#${id}`}>{nome}</a>)}
      </nav>
      <LinkWhatsApp className="btn-wa" mensagem={MSG_ORCAMENTO}>
        <IconeWhatsApp /> Falar no WhatsApp
      </LinkWhatsApp>
    </header>
  );
}
