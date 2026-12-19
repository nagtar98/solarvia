import { Sun } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <a className="brand brand-light" href="#inicio">
          <span className="brand-mark"><Sun aria-hidden="true" /></span>
          <span>SolarVía</span>
        </a>
        <p>© {new Date().getFullYear()} SolarVía Energía S.L.</p>
        <div className="footer-links">
          <a href="#aviso-legal">Aviso legal</a>
          <a href="#privacidad">Privacidad</a>
        </div>
      </div>
    </footer>
  );
}
