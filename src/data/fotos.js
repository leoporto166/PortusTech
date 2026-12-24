/* Fotos do site em WebP, com uma versão menor para celular. O navegador escolhe pela largura
   informada em "sizes". Os .jpg/.png ao lado, em assets/, são os originais e não entram no site. */
import telasP from '../../assets/fotos/telas-650.webp';
import telasG from '../../assets/fotos/telas-1000.webp';
import sitesP from '../../assets/fotos/sites-650.webp';
import sitesG from '../../assets/fotos/sites-1100.webp';
import cardapioP from '../../assets/fotos/cardapio-480.webp';
import cardapioG from '../../assets/fotos/cardapio-1100.webp';
import meuSiteP from '../../assets/fotos/meu-site-300.webp';
import meuSiteG from '../../assets/fotos/meu-site-600.webp';
import navioP from '../../assets/fotos/navio-portus-1100.webp';
import navioG from '../../assets/fotos/navio-portus-1600.webp';
import natucciP from '../../assets/projetos/natucci-650.webp';
import natucciG from '../../assets/projetos/natucci-1100.webp';
import brasaP from '../../assets/projetos/brasa-blend-650.webp';
import brasaG from '../../assets/projetos/brasa-blend-1280.webp';

const foto = (menor, larguraMenor, src, width, height) => ({
  src, width, height, srcSet: `${menor} ${larguraMenor}w, ${src} ${width}w`,
});
const unsplash = (id, menor, width, height, q) => {
  const url = (w) => `https://images.unsplash.com/${id}?w=${w}&q=${q}&auto=format`;
  return foto(url(menor), menor, url(width), width, height);
};

export const FOTOS = {
  telas: foto(telasP, 650, telasG, 1000, 1500),
  sites: foto(sitesP, 650, sitesG, 1100, 734),
  cardapio: foto(cardapioP, 480, cardapioG, 1100, 734),
  meuSite: foto(meuSiteP, 300, meuSiteG, 600, 800),
  navio: foto(navioP, 1100, navioG, 1600, 1066),
  natucci: foto(natucciP, 650, natucciG, 1100, 646),
  brasa: foto(brasaP, 650, brasaG, 1280, 720),
  graficos: unsplash('photo-1460925895917-afdab827c52f', 420, 700, 467, 72),
  painel: unsplash('photo-1551288049-bebda4e38f71', 600, 800, 533, 70),
};
