import { useEffect, useRef } from 'react';

/** Capa com a cena 3D. O three.js é carregado à parte, para o texto aparecer primeiro. */
export default function CenaPorto({ children }) {
  const heroRef = useRef(null);
  const canvasRef = useRef(null);
  const escurecerRef = useRef(null);

  useEffect(() => {
    let cena = null;
    let desmontado = false;

    const aoRolar = () => {
      const progresso = Math.min(1, window.scrollY / (heroRef.current.offsetHeight * 0.65));
      escurecerRef.current.style.opacity = progresso;
      cena?.setScrollProgress(progresso);
    };

    import('../../scene/createPortScene.js')
      .then(({ createPortScene }) => {
        if (desmontado) return;
        cena = createPortScene({ canvas: canvasRef.current, hero: heroRef.current });
        aoRolar();
      })
      .catch((erro) => console.error('Não foi possível carregar a cena 3D:', erro));

    window.addEventListener('scroll', aoRolar, { passive: true });
    aoRolar();

    return () => {
      desmontado = true;
      window.removeEventListener('scroll', aoRolar);
      cena?.dispose();
    };
  }, []);

  return (
    <div id="topo" ref={heroRef}>
      <canvas id="scene" ref={canvasRef} aria-hidden="true" />
      {children}
      <div className="escurecer" ref={escurecerRef} />
    </div>
  );
}
