import logo from '../../assets/logo-navio-verde-240.webp';
import LinkWhatsApp from '../components/LinkWhatsApp.jsx';
import ItemPlano from '../components/Planos/ItemPlano.jsx';
import Perguntas from '../components/Perguntas.jsx';
import Rodape from '../components/Rodape.jsx';
import { PAGINAS, COMO } from './conteudo.jsx';

export default function Servico({ slug }) {
  const p = PAGINAS[slug];
  const mensagem = `Olá, vim pela página "${p.titulo}" do site da Portus Tech e quero um orçamento.`;
  return (
    <>
    <main className="pagina">
      <a className="pagina-marca" href="/"><img src={logo} alt="" width="48" height="32" /><span>PORTUS <b>TECH</b></span></a>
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
              <ul>{plano.itens.map((item) => <li key={item}><ItemPlano texto={item} /></li>)}</ul>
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
        <Perguntas lista={p.perguntas} />
      </section>
    </main>
    <Rodape inicio="/" />
    </>
  );
}
