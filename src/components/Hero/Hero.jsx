import CenaPorto from './CenaPorto.jsx';
import LinkWhatsApp from '../LinkWhatsApp.jsx';
import IconeWhatsApp from '../IconeWhatsApp.jsx';
import { MSG_ORCAMENTO } from '../../data/contato.js';

function BotaoTopo() {
  return (
    <LinkWhatsApp className="btn-wa" mensagem={MSG_ORCAMENTO}>
      <IconeWhatsApp /> Falar com a gente no WhatsApp
    </LinkWhatsApp>
  );
}

export default function Hero() {
  return (
    <CenaPorto>
      <div className="veu" />
      <header className="topbar">
        <a className="logo" href="#">PORTUS <span>TECH</span></a>
        <BotaoTopo />
      </header>
      <main className="hero">
        <h1>Portus <span>Tech</span></h1>
        <div className="slogan">Seu negócio no porto certo</div>
        <div className="acoes">
          <BotaoTopo />
          <a className="btn btn-borda" href="#planos">Ver planos</a>
        </div>
      </main>
    </CenaPorto>
  );
}
