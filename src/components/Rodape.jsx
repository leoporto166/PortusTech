import logo from '../../assets/logo-navio-verde.png';
import LinkWhatsApp from './LinkWhatsApp.jsx';
import { MSG_ORCAMENTO } from '../data/contato.js';

const EXPLORAR = [
  ['#topo', 'Início'],
  ['#planos', 'Planos'],
  ['#projetos', 'Projetos'],
  ['#depoimentos', 'Clientes'],
];

const SERVICOS = [
  ['/criacao-de-sites/', 'Criação de sites'],
  ['/cardapio-digital/', 'Cardápio digital'],
  ['/sistemas-sob-medida/', 'Sistemas sob medida'],
  ['/criacao-de-sites-goiania/', 'Sites em Goiânia'],
];

export default function Rodape() {
  return (
    <footer>
      <div className="container">
        <div className="rodape-topo">
          <div className="rodape-marca">
            <a className="rodape-logo" href="#topo">
              <img src={logo} alt="" />
              <div>PORTUS <span>TECH</span></div>
            </a>
            <p className="rodape-frase">Seu negócio no porto certo. Sites, cardápios digitais e sistemas sob medida.</p>
            <p className="rodape-selo">Goiânia, GO · Atendimento online</p>
          </div>

          <nav aria-label="Explorar">
            <h3>Explorar</h3>
            <ul>{EXPLORAR.map(([href, nome]) => <li key={href}><a href={href}>{nome}</a></li>)}</ul>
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

        <div className="rodape-base">
          <p>© 2026 Portus Tech — Leonardo Porto. Todos os direitos reservados.</p>
          <nav aria-label="Documentos">
            <a href="./privacidade/" target="_blank" rel="noopener noreferrer">Política de privacidade</a>
            <a href="./termos/" target="_blank" rel="noopener noreferrer">Termos de uso</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
