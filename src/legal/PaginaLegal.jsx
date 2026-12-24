import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import logo from '../../assets/logo-navio-verde-240.webp';
import LinkWhatsApp from '../components/LinkWhatsApp.jsx';
import { iniciarNavegacao } from '../navegacao.js';
import '../styles/fontes.css';
import './legal.css';

export const EMAIL = 'portusstech@gmail.com';

export function Contatos() {
  return (
    <p>
      <LinkWhatsApp mensagem="Olá, tenho uma dúvida sobre os documentos do site da Portus Tech.">WhatsApp (62) 98261-6305</LinkWhatsApp>
      {' · '}
      <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
    </p>
  );
}

function PaginaLegal({ titulo, secoes, outra }) {
  return (
    <main className="legal">
      <a className="legal-marca" href="../">
        <img src={logo} alt="" width="240" height="160" />
        <span>PORTUS <b>TECH</b></span>
      </a>
      <h1>{titulo}</h1>
      <p className="legal-data">Última atualização: 14 de dezembro de 2026.</p>
      {secoes.map(([nome, conteudo], i) => (
        <section key={nome}>
          <h2>{i + 1}. {nome}</h2>
          {conteudo}
        </section>
      ))}
      <nav className="legal-rodape" aria-label="Outras páginas">
        <a href="../">Voltar ao site</a>
        <a href={outra.href}>{outra.nome}</a>
      </nav>
    </main>
  );
}

export function renderizar(props) {
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <PaginaLegal {...props} />
    </StrictMode>
  );
  iniciarNavegacao();
}
