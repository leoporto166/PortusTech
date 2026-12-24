import LinkWhatsApp from '../LinkWhatsApp.jsx';
import IconeWhatsApp from '../IconeWhatsApp.jsx';

export default function CardServico({ servico, ativo, onAlternar, onFechar }) {
  const fechar = (e) => {
    e.stopPropagation();
    onFechar();
  };

  return (
    <div className={ativo ? 'card-srv ativo' : 'card-srv'} style={{ background: servico.cor }} onClick={onAlternar}>
      <img className="card-foto" alt={servico.alt} loading="lazy" sizes="(max-width:700px) 600px, 810px" {...servico.foto} />
      <div className="card-sombra" />
      <div className="card-conteudo">
        <span className="card-traco" />
        <h3>{servico.titulo}</h3>
        <p className="card-resumo">{servico.resumo}</p>
        <p className="card-hint">Clique para saber mais</p>
        <div className="card-extra">
          <div className="card-detalhes">
            <p><strong>Como funciona:</strong> {servico.comoFunciona}</p>
            <p><strong>Exemplos:</strong> {servico.exemplos}</p>
            <div className="card-acoes">
              <LinkWhatsApp className="card-wa" mensagem={servico.mensagem} onClick={(e) => e.stopPropagation()}>
                <IconeWhatsApp tamanho={14} />Falar no WhatsApp
              </LinkWhatsApp>
              <span className="card-fechar" onClick={fechar}>Clique para fechar</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
