/** Item da lista de um plano. A palavra "grátis" sai em destaque. */
export default function ItemPlano({ texto }) {
  return <span>{texto.split(/(grátis)/).map((t, i) => (t === 'grátis' ? <strong key={i} className="gratis">{t}</strong> : t))}</span>;
}
