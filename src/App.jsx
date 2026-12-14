import Header from './components/Header.jsx';
import Hero from './components/Hero/Hero.jsx';
import Servicos from './components/Servicos/Servicos.jsx';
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
      <Servicos />
      <Planos />
      {/* <Projetos /> */}
      <Depoimentos />
      <Contato />
      <Rodape />
    </>
  );
}
