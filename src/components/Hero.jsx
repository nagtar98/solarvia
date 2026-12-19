import { ArrowRight, BadgeCheck, Building2, Home, Leaf } from 'lucide-react';

export default function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="eyebrow"><BadgeCheck aria-hidden="true" /> Empresa solar certificada</div>
          <h1>Energia solar que baja tu factura desde el primer día</h1>
          <p className="hero-lead">
            Diseñamos una instalación a medida, gestionamos las subvenciones y te acompañamos durante toda su vida útil.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#calculadora">
              Calcular mi ahorro <ArrowRight aria-hidden="true" />
            </a>
            <a className="text-link" href="#como-funciona">Ver cómo funciona</a>
          </div>
          <div className="trust-row" aria-label="Datos destacados">
            <div><strong>25 años</strong><span>de garantía</span></div>
            <div><strong>1.200+</strong><span>hogares atendidos</span></div>
            <div><strong>4.9/5</strong><span>valoración media</span></div>
          </div>
        </div>

        <div className="hero-visual" aria-label="Vivienda con instalación solar">
          <div className="solar-orbit orbit-one" />
          <div className="solar-orbit orbit-two" />
          <div className="house-card">
            <div className="house-sun"><Leaf aria-hidden="true" /></div>
            <div className="house-roof" />
            <div className="solar-panel panel-one"><span /><span /><span /></div>
            <div className="solar-panel panel-two"><span /><span /><span /></div>
            <div className="house-wall">
              <div className="house-door" />
              <div className="house-window" />
            </div>
          </div>
          <div className="float-card savings-card">
            <span>Ahorro estimado</span>
            <strong>hasta 70%</strong>
          </div>
          <div className="float-card types-card">
            <span><Home aria-hidden="true" /> Viviendas</span>
            <span><Building2 aria-hidden="true" /> Empresas</span>
          </div>
        </div>
      </div>
    </section>
  );
}
