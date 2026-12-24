import { useEffect, useRef, useState } from 'react';
import { temPlacaDeVideo } from '../../scene/assets.js';

/** Capa com a cena 3D. O three.js é carregado à parte, para o texto aparecer primeiro. */
export default function CenaPorto({ children }) {
  const heroRef = useRef(null);
  const canvasRef = useRef(null);
  const escurecerRef = useRef(null);
  const tentativas = useRef(0);
  const [versao, setVersao] = useState(0); // muda quando a cena precisa ser recriada

  useEffect(() => {
    let cena = null;
    let desmontado = false;
    let observador = null;
    const canvas = canvasRef.current;

    /* O celular pode descartar o WebGL para liberar memória.
       Esconde o canvas (fica o degradê) e recria a cena quando a capa estiver visível. */
    const aoPerderContexto = (evento) => {
      evento.preventDefault();
      canvas.style.visibility = 'hidden';
      heroRef.current.classList.remove('com-cena');
      if (observador || tentativas.current >= 5) return;
      observador = new IntersectionObserver(([capa]) => {
        if (!capa.isIntersecting || document.hidden) return;
        tentativas.current += 1;
        setVersao((v) => v + 1);
      });
      observador.observe(heroRef.current);
    };
    canvas.addEventListener('webglcontextlost', aoPerderContexto);

    const aoRolar = () => {
      const progresso = Math.min(1, window.scrollY / (heroRef.current.offsetHeight * 0.65));
      escurecerRef.current.style.opacity = progresso;
      cena?.setScrollProgress(progresso);
    };

    /* Sem placa de vídeo a cena não abre: nem baixa o three.js, fica o degradê com o nome */
    (temPlacaDeVideo() ? import('../../scene/createPortScene.js') : Promise.resolve({}))
      .then(({ createPortScene }) => {
        if (desmontado || !createPortScene) return;
        cena = createPortScene({ canvas, hero: heroRef.current });
        aoRolar();
        return cena?.pronto;
      })
      .catch((erro) => console.error('Não foi possível carregar a cena 3D:', erro))
      .finally(() => { if (!desmontado) window.__portusPronto?.(); });

    window.addEventListener('scroll', aoRolar, { passive: true });
    aoRolar();

    return () => {
      desmontado = true;
      observador?.disconnect();
      canvas.removeEventListener('webglcontextlost', aoPerderContexto);
      window.removeEventListener('scroll', aoRolar);
      cena?.dispose();
    };
  }, [versao]);

  return (
    <div id="topo" ref={heroRef}>
      <canvas key={versao} id="scene" ref={canvasRef} aria-hidden="true" />
      {children}
      <div className="escurecer" ref={escurecerRef} />
    </div>
  );
}
