import Header from './components/Header.jsx';
import Hero from './components/Hero/Hero.jsx';
import Manifesto from './components/Manifesto.jsx';
import Servicos from './components/Servicos/Servicos.jsx';
import Faixa from './components/Faixa.jsx';
import Planos from './components/Planos/Planos.jsx';
// Projetos oculto até existirem projetos para mostrar
// import Projetos from './components/Projetos/Projetos.jsx';
import Depoimentos from './components/Depoimentos/Depoimentos.jsx';
import Contato from './components/Contato.jsx';
import Rodape from './components/Rodape.jsx';

export default function App() {
  return (
    <>
      <Header />
      <Hero />
      <Manifesto />
      <Servicos />
      <Faixa />
      <Planos />
      {/* <Projetos /> */}
      <Depoimentos />
      <Contato />
      <Rodape />
    </>
  );
}
