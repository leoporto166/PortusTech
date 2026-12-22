import LinkWhatsApp from '../LinkWhatsApp.jsx';
import ItemPlano from './ItemPlano.jsx';

export default function PrecoCard({ plano }) {
  return (
    <div className="preco-card destaque">
      {plano.popular && <p className="badge">✦ Mais popular</p>}
      <p className="icone">{plano.icone}</p>
      <h3>{plano.nome}</h3>
      <p className="desc">{plano.descricao}</p>
      {plano.de && <p className="preco-riscado">{plano.de}</p>}
      <div className="preco">{plano.preco}<small>{plano.sufixo}</small></div>
      <ul>
        {plano.itens.map((item) => <li key={item}><ItemPlano texto={item} /></li>)}
      </ul>
      <LinkWhatsApp className="btn-preco" mensagem={plano.mensagem}>Quero este plano</LinkWhatsApp>
    </div>
  );
}
