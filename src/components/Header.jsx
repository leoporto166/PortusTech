import { useEffect, useState } from 'react';
import logoNavio from '../../assets/logo-navio-verde.png';
import LinkWhatsApp from './LinkWhatsApp.jsx';
import IconeWhatsApp from './IconeWhatsApp.jsx';
import { MSG_ORCAMENTO } from '../data/contato.js';

const SECOES = [
  { id: 'servicos', nome: 'Serviços' },
  { id: 'planos', nome: 'Planos' },
  // { id: 'projetos', nome: 'Projetos' },
  { id: 'depoimentos', nome: 'Clientes' },
  { id: 'contato', nome: 'Contato' },
];

export default function Header() {
  const [rolou, setRolou] = useState(false);

  useEffect(() => {
    const aoRolar = () => setRolou(window.scrollY > 24);
    aoRolar();
    window.addEventListener('scroll', aoRolar, { passive: true });
    return () => window.removeEventListener('scroll', aoRolar);
  }, []);

  return (
    <header className={rolou ? 'topbar rolou' : 'topbar'}>
      <a className="logo" href="#topo"><img src={logoNavio} alt="" />
        <div>PORTUS <span>TECH</span></div>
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
