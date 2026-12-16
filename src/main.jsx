import { StrictMode } from 'react';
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

adiantarDownloads();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
