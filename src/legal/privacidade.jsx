import { renderizar, Contatos } from './PaginaLegal.jsx';

const SECOES = [
  ['Quem somos', <p>A Portus Tech, marca de Leonardo Porto, sediada em Goiânia (GO), cria sites, cardápios digitais e sistemas sob medida, com atendimento online. Somos os responsáveis pelo tratamento dos dados descritos nesta política, conforme a Lei Geral de Proteção de Dados (Lei nº 13.709/2018, LGPD).</p>],
  ['Quais dados tratamos', <>
    <p>O site não tem cadastro nem formulário. Recebemos dados quando você fala com a gente pelo WhatsApp, e-mail ou Instagram:</p>
    <ul>
      <li>nome, telefone e e-mail;</li>
      <li>informações sobre o seu negócio e o projeto;</li>
      <li>textos, imagens e arquivos que você enviar para a execução do serviço.</li>
    </ul>
  </>],
  ['Para que usamos', <p>Para responder ao seu contato, montar orçamentos, executar e dar suporte ao serviço contratado, tratar de pagamentos e cumprir obrigações legais. As conversas são usadas apenas para o atendimento e o projeto.</p>],
  ['Compartilhamento', <p>Não vendemos seus dados nem os compartilhamos para publicidade de terceiros. Eles só passam por fornecedores necessários ao serviço (como mensagens, hospedagem e registro de domínio) ou são entregues quando a lei ou uma autoridade competente exigir.</p>],
  ['Cookies e serviços de terceiros', <p>Este site não usa cookies de publicidade nem ferramentas de análise de visitas. Ele carrega fontes do Google Fonts e imagens do Unsplash, e os botões de contato abrem o WhatsApp. Esses serviços e a hospedagem do site podem registrar dados técnicos, como o endereço IP, conforme as políticas de cada um. Você pode bloquear cookies nas configurações do navegador.</p>],
  ['Por quanto tempo guardamos', <p>Pelo tempo necessário para o atendimento e o serviço, ou pelo prazo que a lei exigir. Depois disso, os dados são apagados.</p>],
  ['Seus direitos', <p>Pelo artigo 18 da LGPD, você pode pedir a confirmação do tratamento, o acesso, a correção, a exclusão ou a portabilidade dos seus dados, saber com quem foram compartilhados e revogar o consentimento. Basta falar com a gente pelos canais abaixo.</p>],
  ['Contato', <Contatos />],
];

renderizar({ titulo: 'Política de privacidade', secoes: SECOES, outra: { href: '../termos/', nome: 'Termos de uso' } });
