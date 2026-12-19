/* Gera o HTML de cada página no build, para o Google e os robôs de IA lerem sem rodar JavaScript. */
import { renderToString } from 'react-dom/server';
import App from './App.jsx';
import Servico from './paginas/Servico.jsx';
import { PAGINAS } from './paginas/conteudo.jsx';

export const paginas = { inicio: 'index.html' };
for (const slug of Object.keys(PAGINAS)) paginas[slug] = `${slug}/index.html`;

export const render = (nome) => renderToString(nome === 'inicio' ? <App /> : <Servico slug={nome} />);
