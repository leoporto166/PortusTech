import { renderizar, Contatos } from './PaginaLegal.jsx';

const SECOES = [
  ['Quem somos e aceitação', <p>A Portus Tech, marca de Leonardo Porto, sediada em Goiânia (GO), atende clientes online. Ao navegar neste site ou pedir um orçamento, você concorda com estes termos.</p>],
  ['Serviços', <p>Criamos sites, cardápios digitais e sistemas sob medida. O escopo de cada projeto é o descrito no orçamento aprovado.</p>],
  ['Preços e pagamento', <p>Os valores exibidos no site são de referência e podem mudar. O preço é fechado no orçamento aprovado, com 50% pagos na entrada e 50% após a sua aprovação do trabalho.</p>],
  ['Prazos', <p>A entrega leva de 5 a 15 dias úteis, conforme o projeto, contados a partir do recebimento de todo o material necessário (textos, imagens e informações). Projetos sob medida podem ter outro prazo, informado no orçamento.</p>],
  ['O que não está incluído', <>
    <p>Salvo se constar no orçamento, não fazem parte do serviço:</p>
    <ul>
      <li>lojas virtuais complexas;</li>
      <li>produção de artigos ou textos extensos;</li>
      <li>sessões de fotos presenciais;</li>
      <li>licenças, assinaturas e ferramentas pagas de terceiros.</li>
    </ul>
  </>],
  ['Ajustes e suporte', <p>A quantidade de rodadas de ajustes e o período de suporte são os do plano contratado. Mudanças fora do escopo são orçadas à parte.</p>],
  ['Hospedagem e manutenção', <p>Serviço mensal e opcional, sem fidelidade. Inclui manter o site no ar com HTTPS e monitoramento, correção de falhas e até 2 pequenas alterações por mês.</p>],
  ['Propriedade intelectual e portfólio', <>
    <p>Após o pagamento integral, o site, o domínio e os arquivos criados para o projeto passam a ser do cliente. Componentes, bibliotecas e materiais de terceiros continuam sujeitos às respectivas licenças. Podemos exibir o trabalho no nosso portfólio.</p>
    <p>A marca, os textos e o layout deste site são da Portus Tech e não podem ser copiados sem autorização.</p>
  </>],
  ['Cancelamento', <p>Em contratações feitas à distância por consumidor, vale o direito de arrependimento em até 7 dias, previsto no artigo 49 do Código de Defesa do Consumidor. Nos demais casos, o cancelamento é combinado entre as partes, considerando o trabalho já realizado.</p>],
  ['Links externos', <p>Não respondemos pelo conteúdo de sites e aplicativos de terceiros acessados a partir daqui.</p>],
  ['Lei e foro', <p>Estes termos seguem a lei brasileira. Fica eleito o foro de Goiânia (GO), sem prejuízo do direito do consumidor de recorrer ao foro do seu domicílio.</p>],
  ['Contato', <Contatos />],
];

renderizar({ titulo: 'Termos de uso', secoes: SECOES, outra: { href: '../privacidade/', nome: 'Política de privacidade' } });
