import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import Servico from './Servico.jsx';
import './paginas.css';
import '../styles/rodape.css';
import '../styles/interacoes.css';
import { iniciarNavegacao } from '../navegacao.js';

const raiz = document.getElementById('root');
createRoot(raiz).render(<StrictMode><Servico slug={raiz.dataset.pagina} /></StrictMode>);
iniciarNavegacao();
