import { SITES, CARDAPIOS } from './planos.js';

/** Perguntas da página inicial: [pergunta, resposta]. Os preços vêm de planos.js; prazo e pagamento seguem os termos de uso. */
export const PERGUNTAS = [
  ['Quanto custa um site?', `A Landing Page sai por ${SITES[0].preco},99, o Site Profissional por ${SITES[1].preco} e o Site Ultra por ${SITES[2].preco}, em valor único. Os cardápios digitais começam em ${CARDAPIOS[0].preco}, e os sistemas sob medida têm orçamento próprio.`],
  ['Em quanto tempo fica pronto?', 'De 5 a 15 dias úteis, conforme o projeto, contados a partir do recebimento dos textos, imagens e informações. Projetos sob medida podem ter outro prazo, informado no orçamento.'],
  ['Como funciona o pagamento?', '50% na entrada e 50% depois que você aprovar o trabalho.'],
  ['Preciso pagar mensalidade?', 'A hospedagem com manutenção é opcional e custa R$ 59,99 por mês. É por ela que deixamos seu site no ar. Inclui HTTPS, monitoramento e até 2 pequenas alterações por mês.'],
  ['O site é meu depois de pronto?', 'Sim. Após o pagamento integral, o site, o domínio e os arquivos criados para o projeto passam a ser seus.'],
  ['Vocês atendem outras cidades?', 'Sim. O atendimento é online, para todo o Brasil.'],
];
