import { useEffect, useRef, useState } from 'react';
import logo from '../../assets/logo-navio-verde-240.webp';
import LinkWhatsApp from './LinkWhatsApp.jsx';
import { MSG_ORCAMENTO } from '../data/contato.js';

const EXPLORAR = [
  ['#topo', 'Início'],
  ['#planos', 'Planos'],
  ['#projetos', 'Projetos'],
  ['#depoimentos', 'Clientes'],
  ['#perguntas', 'Perguntas'],
];

const SERVICOS = [
  ['/criacao-de-sites/', 'Criação de sites'],
  ['/cardapio-digital/', 'Cardápio digital'],
  ['/sistemas-sob-medida/', 'Sistemas sob medida'],
  ['/criacao-de-sites-goiania/', 'Sites em Goiânia'],
];

/** Onda que se repete a cada 1200 de largura: o desenho tem o dobro e desliza metade, sem emenda. */
function Onda({ nome }) {
  return (
    <svg className={`mar-onda ${nome}`} viewBox="0 0 2400 120" preserveAspectRatio="none">
      <path d="M0 44C150 4 300 4 450 40S750 84 900 60 1110 54 1200 44C1350 4 1500 4 1650 40S1950 84 2100 60 2310 54 2400 44V120H0Z" />
    </svg>
  );
}

/** Nome da empresa em tamanho gigante, meio dentro d'água, com o navio passando na frente. */
function Mar() {
  const ref = useRef(null);
  const [chegou, setChegou] = useState(false);
  const [visivel, setVisivel] = useState(false); // as ondas só se mexem quando aparecem na tela

  useEffect(() => {
    const observador = new IntersectionObserver(([e]) => {
      setVisivel(e.isIntersecting);
      if (e.isIntersecting) setChegou(true);
    }, { threshold: 0.15 });
    observador.observe(ref.current);
    return () => observador.disconnect();
  }, []);

  return (
    <div className={`mar${chegou ? ' chegou' : ''}${visivel ? ' andando' : ''}`} ref={ref} aria-hidden="true">
      <p className="mar-nome"><span>Portus</span> <span>Tech</span></p>
      <Onda nome="fundo" />
      <div className="mar-navio"><img src={logo} alt="" width="240" height="160" loading="lazy" /></div>
      <Onda nome="frente" />
    </div>
  );
}

/** inicio: endereço da página inicial. Vazio quando o rodapé já está nela. */
export default function Rodape({ inicio = '' }) {
  return (
    <footer className="rodape">
      <div className="container">
        <div className="rodape-topo">
          <div className="rodape-marca">
            <p className="rodape-frase">Seu negócio no <em>porto certo.</em></p>
            <p className="rodape-resumo">Sites, cardápios digitais e sistemas sob medida.</p>
            <p className="rodape-selo">Goiânia, GO · Atendimento online</p>
          </div>

          <nav aria-label="Explorar">
            <h3>Explorar</h3>
            <ul>{EXPLORAR.map(([href, nome]) => <li key={href}><a href={inicio && href === '#topo' ? inicio : inicio + href}>{nome}</a></li>)}</ul>
          </nav>

          <nav aria-label="Serviços">
            <h3>Serviços</h3>
            <ul>{SERVICOS.map(([href, nome]) => <li key={href}><a href={href}>{nome}</a></li>)}</ul>
          </nav>

          <div>
            <h3>Contato</h3>
            <ul><li><LinkWhatsApp mensagem={MSG_ORCAMENTO}>Solicitar orçamento</LinkWhatsApp></li><li><a href="https://www.instagram.com/portusstech/" target="_blank" rel="noopener noreferrer">Instagram</a></li><li><a href="mailto:portusstech@gmail.com">portusstech@gmail.com</a></li></ul>
          </div>
        </div>
      </div>

      <Mar />

      <div className="rodape-base">
        <p>© 2026 Portus Tech — Leonardo Porto. Todos os direitos reservados.</p>
        <nav aria-label="Documentos">
          <a href="/privacidade/" target="_blank" rel="noopener noreferrer">Política de privacidade</a>
          <a href="/termos/" target="_blank" rel="noopener noreferrer">Termos de uso</a>
        </nav>
      </div>
    </footer>
  );
}
