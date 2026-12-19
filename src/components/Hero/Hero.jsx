import CenaPorto from './CenaPorto.jsx';
import LinkWhatsApp from '../LinkWhatsApp.jsx';
import IconeWhatsApp from '../IconeWhatsApp.jsx';
import { MSG_ORCAMENTO } from '../../data/contato.js';

export default function Hero() {
  return (
    <CenaPorto>
      <div className="veu" />
      <main className="hero">
        {/* Com a cena 3D no ar, a marca é desenhada no céu e este texto fica só para leitores de tela */}
        <p className="hero-marca">Portus <span>Tech</span></p>
        <p className="hero-frase">Seu negócio no <em>porto certo</em></p>
        <h1 className="hero-sub">Criação de sites, cardápios digitais e sistemas sob medida.</h1>
        <div className="acoes">
          <LinkWhatsApp className="btn-wa" mensagem={MSG_ORCAMENTO}>
            <IconeWhatsApp /> Falar no WhatsApp
          </LinkWhatsApp>
          <a className="btn btn-borda" href="#planos">Ver planos</a>
        </div>
      </main>
    </CenaPorto>
  );
}
