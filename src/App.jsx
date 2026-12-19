import Header from './components/Header';
import Hero from './components/Hero';
import Beneficios from './components/Beneficios';
import Proceso from './components/Proceso';
import Calculadora from './components/Calculadora';
import Footer from './components/Footer';
import './App.css';

export default function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <Hero />
        <Beneficios />
        <Proceso />
        <Calculadora />
      </main>
      <Footer />
    </div>
  );
}