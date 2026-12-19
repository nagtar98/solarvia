import { Clock3, ShieldCheck, Zap } from 'lucide-react';

const beneficios = [
  {
    icon: Clock3,
    title: 'Instalación ágil',
    text: 'Un equipo técnico propio coordina permisos y montaje sin retrasos innecesarios.',
  },
  {
    icon: ShieldCheck,
    title: 'Garantía de 25 años',
    text: 'Paneles certificados y componentes seleccionados para durar y rendir.',
  },
  {
    icon: Zap,
    title: 'Subvenciones incluidas',
    text: 'Revisamos ayudas disponibles y te acompañamos en toda la documentación.',
  },
];

export default function Beneficios() {
  return (
    <section className="section" id="beneficios">
      <div className="container">
        <div className="section-heading">
          <span className="section-kicker">Ventajas reales</span>
          <h2>Solar, sin complicaciones</h2>
          <p>Cuidamos cada detalle para que empezar a ahorrar sea sencillo y seguro.</p>
        </div>
        <div className="benefit-grid">
          {beneficios.map(({ icon: Icon, title, text }) => (
            <article className="benefit-card" key={title}>
              <div className="benefit-icon"><Icon aria-hidden="true" /></div>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
