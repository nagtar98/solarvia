import { ClipboardCheck, DraftingCompass, Zap } from 'lucide-react';

const pasos = [
  { icon: ClipboardCheck, number: '01', title: 'Analizamos tu consumo', text: 'Estudiamos tu factura y tus necesidades reales.' },
  { icon: DraftingCompass, number: '02', title: 'Diseñamos la instalación', text: 'Optimizamos orientación, potencia y presupuesto.' },
  { icon: Zap, number: '03', title: 'Empiezas a ahorrar', text: 'Gestionamos la instalación y la puesta en marcha.' },
];

export default function Proceso() {
  return (
    <section className="section process-section" id="como-funciona">
      <div className="container">
        <div className="section-heading">
          <span className="section-kicker">Un proceso sencillo</span>
          <h2>De tu factura a la energía solar en 3 pasos</h2>
        </div>
        <div className="process-grid">
          {pasos.map(({ icon: Icon, number, title, text }) => (
            <article className="process-card" key={number}>
              <span className="step-number">{number}</span>
              <div className="process-icon"><Icon aria-hidden="true" /></div>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
