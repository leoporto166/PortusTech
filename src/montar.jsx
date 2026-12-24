import { StrictMode } from 'react';
import { flushSync } from 'react-dom';
import { createRoot, hydrateRoot } from 'react-dom/client';

/** Liga o React na página. No site publicado o HTML já vem pronto (scripts/prerender.mjs) e é aproveitado;
    apagar e desenhar de novo atrasava a página no celular. */
export function montar(pagina) {
  const raiz = document.getElementById('root');
  const conteudo = <StrictMode>{pagina}</StrictMode>;
  /* Quem pede menos movimento recebe um HTML diferente do gravado: nesse caso desenha do zero */
  const menosMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* flushSync: a página precisa estar montada antes de a navegação procurar a seção do endereço (/#planos) */
  flushSync(() => {
    if (raiz.firstElementChild && !menosMovimento) hydrateRoot(raiz, conteudo);
    else createRoot(raiz).render(conteudo);
  });
}
