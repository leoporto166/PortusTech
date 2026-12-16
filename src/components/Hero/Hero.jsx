import CenaPorto from './CenaPorto.jsx';
import LinkWhatsApp from '../LinkWhatsApp.jsx';
import IconeWhatsApp from '../IconeWhatsApp.jsx';
import { MSG_ORCAMENTO } from '../../data/contato.js';

export default function Hero() {
  return (
    <CenaPorto>
      <div className="veu" />
      <main className="hero">
        {/* Com a cena 3D no ar, o título é desenhado no céu e este fica só para leitores de tela e Google */}
        <h1>Portus <span>Tech</span></h1>
        <p className="hero-frase">Seu negócio no <em>porto certo</em></p>
        <p className="hero-sub">Sites, cardápios digitais e sistemas sob medida.</p>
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
