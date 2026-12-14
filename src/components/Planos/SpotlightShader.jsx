/**
 * Spotlight CSS puro — cone de luz vindo do topo-centro,
 * nas cores Portus Tech (verde Goiás + menta), sem WebGL.
 * Funciona em qualquer navegador sem depender de GPU.
 */
export default function SpotlightShader() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 0,
        /* Cone largo vindo do topo-centro:
           radial-gradient com centro em 50% -10% (acima da borda superior)
           para simular o spotlight descendo de cima */
        background: `
          radial-gradient(
            ellipse 120% 70% at 50% 0%,
            rgba(0, 107, 63, 0.55) 0%,
            rgba(0, 107, 63, 0.30) 30%,
            rgba(10, 126, 164, 0.12) 55%,
            transparent 75%
          )
        `,
      }}
    />
  );
}
