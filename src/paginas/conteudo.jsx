import { SITES, CARDAPIOS } from '../data/planos.js';

/* Textos das páginas de serviço. Os preços vêm de src/data/planos.js. */
const HOSPEDAGEM = ['A hospedagem está incluída?', 'É um serviço mensal à parte: R$ 59,99 por mês, com HTTPS, monitoramento, até 2 pequenas alterações por mês e sem fidelidade. Nos planos Site Ultra e Cardápio Completo, a primeira mensalidade já está inclusa.'];

const COMO = [
  'Você conta, numa conversa no WhatsApp, sobre o seu negócio e o que ele precisa.',
  'A gente monta o layout com a cara da sua marca, pensado primeiro para o celular.',
  'Publicamos, pronto para receber clientes.',
];

export const PAGINAS = {
  'criacao-de-sites': {
    titulo: 'Criação de sites para empresas',
    intro: 'Landing pages, portfólios e sites institucionais com design para celular e botão de WhatsApp. Você conta sobre o negócio, a gente monta o layout e publica.',
    planos: SITES,
    perguntas: [
      ['Quanto custa um site?', `Na Portus Tech, a Landing Page sai por ${SITES[0].preco},99, o Site Profissional por ${SITES[1].preco} e o Site Ultra por ${SITES[2].preco}, em pagamento único.`],
      ['O domínio está incluído?', 'O plano Site Profissional inclui domínio por 1 ano.'],
      HOSPEDAGEM,
    ],
  },
  'cardapio-digital': {
    titulo: 'Cardápio digital com QR Code',
    intro: 'Para bares, restaurantes, lanchonetes, pizzarias e cafeterias. O cliente escaneia o QR Code na mesa e vê o cardápio atualizado no próprio celular.',
    planos: CARDAPIOS,
    perguntas: [
      ['Quanto custa um cardápio digital?', `Os planos são de ${CARDAPIOS[0].preco}, ${CARDAPIOS[1].preco} e ${CARDAPIOS[2].preco}, em pagamento único.`],
      ['Posso mudar pratos e preços depois?', 'Sim. O cardápio pode ser atualizado a qualquer hora, pelo celular.'],
      HOSPEDAGEM,
    ],
  },
  'sistemas-sob-medida': {
    titulo: 'Sistemas sob medida',
    intro: 'Controle de pedidos, reservas online, gestão de estoque e painel administrativo. Mapeamos o processo do seu negócio e construímos a solução sob encomenda.',
    perguntas: [
      ['Quanto custa um sistema?', 'Depende do que o seu negócio precisa. Entendemos o processo e fechamos o orçamento diretamente com você.'],
      ['Que tipo de sistema vocês fazem?', 'Controle de pedidos, reservas online, gestão de estoque, painel administrativo e o que mais o negócio precisar.'],
    ],
  },
  'criacao-de-sites-goiania': {
    titulo: 'Criação de sites em Goiânia',
    intro: 'A Portus Tech é de Goiânia e cria sites, landing pages, cardápios digitais e sistemas sob medida para negócios da cidade, com atendimento online pelo WhatsApp.',
    planos: SITES,
    perguntas: [
      ['Onde a Portus Tech fica?', 'Em Goiânia (GO), com atendimento online.'],
      ['Quanto custa um site em Goiânia com a Portus Tech?', `A Landing Page sai por ${SITES[0].preco},99, o Site Profissional por ${SITES[1].preco} e o Site Ultra por ${SITES[2].preco}.`],
      HOSPEDAGEM,
    ],
  },
};

export { COMO };
