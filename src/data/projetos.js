import fotoNatucci from '../../assets/projetos/natucci.jpg';
import fotoBrasa from '../../assets/projetos/brasa-blend.jpg';

/**
 * Projetos do portfólio.
 * Só entram sites que fizemos; modelo de demonstração leva a tag 'Modelo'. Para incluir outro, copie o bloco e troque o id.
 * Com um projeto só, o card aparece grande e sem carrossel.
 * Campos: titulo, descricao, tag, cor, imagem (opcional — print do site)
 * e url (opcional — o card vira um link que abre o site em outra aba)
 */
export const PROJETOS = [
  {
    id: 1,
    titulo: 'Natucci Modas',
    descricao: 'Loja de moda no atacado com catálogo, estoque por tamanho e carrinho que envia o pedido pelo WhatsApp.',
    tag: 'Site',
    cor: '#C08A7E',
    imagem: fotoNatucci,
    url: 'https://natuccimodas.netlify.app',
  },
  {
    id: 2,
    titulo: 'Brasa & Blend',
    descricao: 'Modelo de site para hamburgueria: cardápio, monte o seu lanche, sacola e pedido pelo WhatsApp.',
    tag: 'Modelo',
    cor: '#FF4D1C',
    imagem: fotoBrasa,
    url: 'https://brasablend.netlify.app',
  },
];
