import Servico from './Servico.jsx';
import { montar } from '../montar.jsx';
import '../styles/fontes.css';
import './paginas.css';
import '../styles/rodape.css';
import '../styles/interacoes.css';
import { iniciarNavegacao } from '../navegacao.js';

montar(<Servico slug={document.getElementById('root').dataset.pagina} />);
iniciarNavegacao();
