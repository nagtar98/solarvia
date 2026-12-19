import { Sun } from 'lucide-react';

export default function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand" href="#inicio" aria-label="SolarVía, inicio">
          <span className="brand-mark"><Sun aria-hidden="true" /></span>
          <span>SolarVía</span>
        </a>
        <nav className="main-nav" aria-label="Navegación principal">
          <a href="#beneficios">Beneficios</a>
          <a href="#como-funciona">Cómo funciona</a>
          <a href="#calculadora">Calculadora</a>
        </nav>
        <a className="button button-small" href="#calculadora">Calcular ahorro</a>
      </div>
    </header>
  );
}
