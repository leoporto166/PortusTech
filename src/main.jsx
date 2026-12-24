import App from './App.jsx';
import { adiantarDownloads } from './scene/assets.js';
import { montar } from './montar.jsx';
import './styles/fontes.css';
import './styles/base.css';
import './styles/hero.css';
import './styles/servicos.css';
import './styles/planos.css';
import './styles/projetos.css';
import './styles/depoimentos.css';
import './styles/contato.css';
import './styles/botoes.css';
import './styles/premium.css';
import './styles/rodape.css';
import './styles/interacoes.css';
import { iniciarNavegacao } from './navegacao.js';

adiantarDownloads();

montar(<App />);
iniciarNavegacao();
