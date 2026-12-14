import LinkWhatsApp from './LinkWhatsApp.jsx';
import IconeWhatsApp from './IconeWhatsApp.jsx';
import { MSG_ORCAMENTO } from '../data/contato.js';

export default function Contato() {
  return (
    <section id="contato">
      <div className="container">
        <h2>Pronto para colocar seu negócio no porto certo?</h2>
        <LinkWhatsApp className="btn-contato" mensagem={MSG_ORCAMENTO}>
          <IconeWhatsApp tamanho={14} />Falar com a gente no WhatsApp
        </LinkWhatsApp>
      </div>
    </section>
  );
}
