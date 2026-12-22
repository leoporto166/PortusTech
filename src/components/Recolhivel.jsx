/** Área que abre e fecha deslizando. O texto fica sempre no HTML, para o Google ler. */
export default function Recolhivel({ id, aberto, children }) {
  return (
    <div id={id} className={aberto ? 'recolhivel aberto' : 'recolhivel'}>
      <div>{children}</div>
    </div>
  );
}
