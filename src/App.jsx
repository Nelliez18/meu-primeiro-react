import { Header } from './components/Header/Header';
import { Card } from './components/Card/Card';
import { Lista } from './components/Lista/Lista';
import { Footer } from './components/Footer/Footer';

export function App() {
  const tecnologias = ['HTML5 & CSS3', 'JavaScript ES6+', 'React & JSX', 'Vite'];

  return (
    <>
      <Header />
      
      <main style={{ maxWidth: '800px', margin: '0 auto', padding: '1rem' }}>
        <Card 
          titulo="Componentização" 
          descricao="Dividir a interface em partes independentes e reutilizáveis facilita a manutenção do código." 
        />
        <Card 
          titulo="Propriedades (Props)" 
          descricao="Permitem passar dados dinâmicos de um componente pai para um componente filho." 
        />

        <Lista itens={tecnologias} />
      </main>

      <Footer />
    </>
  );
}

export default App;
