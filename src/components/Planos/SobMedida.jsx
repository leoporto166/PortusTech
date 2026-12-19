import LinkWhatsApp from '../LinkWhatsApp.jsx';
import IconeWhatsApp from '../IconeWhatsApp.jsx';

export default function SobMedida() {
  return (
    <div className="preco-grid unico">
      <div className="preco-card sob">
        <p className="icone">🛠️</p>
        <h3>Sistema sob medida</h3>
        <p className="sob-frase">Feito do jeito que o seu negócio funciona.</p>
        <p className="sob-texto">Entendemos o que você precisa e fechamos o orçamento diretamente com você.</p>
        <LinkWhatsApp className="btn-preco" mensagem="Quero um sistema sob medida">
          <IconeWhatsApp tamanho={18} /> Falar no WhatsApp
        </LinkWhatsApp>
      </div>
    </div>
  );
}
