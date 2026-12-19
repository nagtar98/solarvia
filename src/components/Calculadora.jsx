import { useState } from 'react';
import { Sun, Euro, Leaf, CheckCircle2, ArrowRight } from 'lucide-react';

export default function Calculadora() {
  const [gastoMensual, setGastoMensual] = useState(150);
  const [tipoVivienda, setTipoVivienda] = useState('chalet');
  const [estadoEnvio, setEstadoEnvio] = useState('idle');
  const [mensajeError, setMensajeError] = useState('');

  const factor = tipoVivienda === 'chalet' ? 0.7 : tipoVivienda === 'adosado' ? 0.6 : 0.75;
  const ahorroAnual = Math.round(gastoMensual * 12 * factor);
  const numPaneles = Math.max(4, Math.round(gastoMensual / 25));
  const co2Evitado = (numPaneles * 0.35).toFixed(1);

  const manejarEnvio = async (e) => {
    e.preventDefault();
    if (estadoEnvio === 'sending') return;

    const formData = new FormData(e.currentTarget);
    const email = String(formData.get('email')).trim();
    setEstadoEnvio('sending');
    setMensajeError('');

    let response;
    try {
      response = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          monthlyBill: gastoMensual,
          propertyType: tipoVivienda,
        }),
      });
    } catch {
      setEstadoEnvio('error');
      setMensajeError('No se pudo conectar. Comprueba tu conexión e inténtalo de nuevo.');
      return;
    }

    if (!response.ok) {
      setEstadoEnvio('error');
      setMensajeError(
        response.status === 503
          ? 'El formulario aún no está configurado. Inténtalo más tarde.'
          : 'No se pudo enviar la solicitud. Inténtalo de nuevo más tarde.',
      );
      return;
    }

    setEstadoEnvio('sent');
  };

  return (
    <section id="calculadora" className="calculator-section">
      <div className="container">
        <div className="section-heading light-heading">
          <span className="section-kicker">Calculadora solar</span>
          <h2>Descubre tu ahorro potencial</h2>
          <p>Una estimación orientativa basada en tu consumo mensual.</p>
        </div>
        <div className="calculator-card">
          <div className="calculator-controls">
            <div className="range-group">
              <div className="label-row">
                <label htmlFor="gasto">Gasto mensual de luz</label>
                <strong>{gastoMensual} €</strong>
              </div>
              <input
                id="gasto"
                type="range"
                min="50"
                max="400"
                step="10"
                value={gastoMensual}
                onChange={(e) => setGastoMensual(Number(e.target.value))}
              />
              <div className="range-limits"><span>50 €</span><span>400 €</span></div>
            </div>
            <fieldset>
              <legend>Tipo de inmueble</legend>
              <div className="property-options">
                {['chalet', 'adosado', 'nave'].map((tipo) => (
                  <button
                    key={tipo}
                    type="button"
                    onClick={() => setTipoVivienda(tipo)}
                    className={tipoVivienda === tipo ? 'active' : ''}
                    aria-pressed={tipoVivienda === tipo}
                  >
                    {tipo === 'nave' ? 'Nave / local' : tipo}
                  </button>
                ))}
              </div>
            </fieldset>
          </div>
          <div className="calculator-results">
            <div className="result-heading">
              <span>Tu estimación</span>
              <span className="live-badge">Actualizado en vivo</span>
            </div>
            <div className="result-row">
              <span className="result-icon"><Euro aria-hidden="true" /></span>
              <div><span>Ahorro anual</span><strong>{ahorroAnual.toLocaleString('es-ES')} €</strong></div>
            </div>
            <div className="result-row">
              <span className="result-icon amber"><Sun aria-hidden="true" /></span>
              <div><span>Paneles recomendados</span><strong>{numPaneles} placas</strong></div>
            </div>
            <div className="result-row">
              <span className="result-icon"><Leaf aria-hidden="true" /></span>
              <div><span>CO₂ evitado al año</span><strong>{co2Evitado} t</strong></div>
            </div>
            {estadoEnvio !== 'sent' ? (
              <form onSubmit={manejarEnvio} className="study-form">
                <input
                  type="email"
                  name="email"
                  required
                  maxLength={254}
                  autoComplete="email"
                  placeholder="Tu correo electrónico"
                  aria-label="Correo electrónico"
                />
                <button type="submit" disabled={estadoEnvio === 'sending'}>
                  {estadoEnvio === 'sending' ? 'Enviando…' : 'Solicitar estudio gratuito'}
                  {estadoEnvio !== 'sending' && <ArrowRight aria-hidden="true" />}
                </button>
              </form>
            ) : (
              <div className="success-message">
                <CheckCircle2 aria-hidden="true" />
                <div><strong>Solicitud recibida</strong><span>Un técnico te contactará en 24 h.</span></div>
              </div>
            )}
            {estadoEnvio === 'error' && (
              <p className="form-error" role="alert">{mensajeError}</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}