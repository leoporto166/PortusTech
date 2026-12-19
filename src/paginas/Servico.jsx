import logo from '../../assets/logo-navio-verde.png';
import LinkWhatsApp from '../components/LinkWhatsApp.jsx';
import { PAGINAS, COMO } from './conteudo.jsx';

const OUTRAS = [
  ['criacao-de-sites', 'Criação de sites'],
  ['cardapio-digital', 'Cardápio digital'],
  ['sistemas-sob-medida', 'Sistemas sob medida'],
  ['criacao-de-sites-goiania', 'Criação de sites em Goiânia'],
];

export default function Servico({ slug }) {
  const p = PAGINAS[slug];
  const mensagem = `Olá, vim pela página "${p.titulo}" do site da Portus Tech e quero um orçamento.`;
  return (
    <main className="pagina">
      <a className="pagina-marca" href="/"><img src={logo} alt="" width="48" /><span>PORTUS <b>TECH</b></span></a>
      <h1>{p.titulo}</h1>
      <p className="pagina-intro">{p.intro}</p>
      <LinkWhatsApp className="pagina-botao" mensagem={mensagem}>Pedir orçamento no WhatsApp</LinkWhatsApp>

      {p.planos && <section>
        <h2>Planos e preços</h2>
        <div className="pagina-planos">
          {p.planos.map((plano) => (
            <article key={plano.nome}>
              <h3>{plano.nome}</h3>
              <p>{plano.descricao}</p>
              <p className="pagina-preco">{plano.preco}<small>{plano.sufixo}</small></p>
              <ul>{plano.itens.map((item) => <li key={item}>{item}</li>)}</ul>
              <LinkWhatsApp mensagem={plano.mensagem}>Quero este plano</LinkWhatsApp>
            </article>
          ))}
        </div>
      </section>}

      <section>
        <h2>Como funciona</h2>
        <ol>{COMO.map((passo) => <li key={passo}>{passo}</li>)}</ol>
      </section>

      <section>
        <h2>Perguntas frequentes</h2>
        {p.perguntas.map(([pergunta, resposta]) => (
          <div key={pergunta}><h3>{pergunta}</h3><p>{resposta}</p></div>
        ))}
      </section>

      <nav className="pagina-rodape" aria-label="Outras páginas">
        <a href="/">Página inicial</a>
        {OUTRAS.filter(([s]) => s !== slug).map(([s, nome]) => <a key={s} href={`/${s}/`}>{nome}</a>)}
        <a href="/privacidade/">Privacidade</a>
        <a href="/termos/">Termos</a>
      </nav>
    </main>
  );
}
