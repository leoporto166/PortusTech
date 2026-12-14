import { useEffect, useRef, useState } from 'react';

/** Cortina sobre os cards: abre com animação e fecha na hora, para animar de novo. */
export default function Cortina({ children }) {
  const ref = useRef(null);
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    const observador = new IntersectionObserver(([entrada]) => setVisivel(entrada.isIntersecting), { threshold: 0.1 });
    observador.observe(ref.current);
    return () => observador.disconnect();
  }, []);

  return (
    <div className={visivel ? 'grid-cortina-wrap visivel' : 'grid-cortina-wrap'} ref={ref}>
      <div className="cortina-unica" style={visivel ? undefined : { transition: 'none' }} />
      {children}
    </div>
  );
}
