import Perguntas from './Perguntas.jsx';
import { PERGUNTAS } from '../data/perguntas.js';

export default function Duvidas() {
  return (
    <section id="perguntas">
      <h2 className="titulo-secao">Perguntas <span className="destaque-texto">frequentes</span></h2>
      <Perguntas lista={PERGUNTAS} />
    </section>
  );
}
