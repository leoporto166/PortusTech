import { StrictMode } from 'react';
import { flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { adiantarDownloads } from './scene/assets.js';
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

/* flushSync: a página precisa estar montada antes de a navegação procurar a seção do endereço (/#planos) */
const raiz = createRoot(document.getElementById('root'));
flushSync(() => raiz.render(
  <StrictMode>
    <App />
  </StrictMode>
));
iniciarNavegacao();
