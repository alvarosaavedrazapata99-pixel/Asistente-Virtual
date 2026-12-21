import { Reveal } from "./Reveal";

export function PricingComparison() {
  const features = [
    { name: "Bot básico", inicial: true, prof: true, avanz: true },
    { name: "1 canal", inicial: true, prof: true, avanz: true },
    { name: "2+ canales", inicial: false, prof: true, avanz: true },
    { name: "CRM incluido", inicial: false, prof: false, avanz: true },
    { name: "Nivel de interés de cada cliente", inicial: false, prof: true, avanz: true },
    { name: "Seguimiento auto", inicial: false, prof: true, avanz: true },
    { name: "Excel maestro", inicial: false, prof: false, avanz: true },
    { name: "Integraciones", inicial: false, prof: false, avanz: true },
  ];

  return (
    <section id="comparacion">
      <div className="w">
        <Reveal className="sh">
          <div>
            <span className="mono">¿Cuál es tu plan?</span>
            <h2 style={{ marginTop: 10 }}>Compara planes</h2>
          </div>
          <p>Todos los planes incluyen mejora mensual, vigilancia y soporte.</p>
        </Reveal>

        <Reveal className="pricing-table">
          <table>
            <thead>
              <tr>
                <th>Funcionalidad</th>
                <th>Inicial</th>
                <th>Profesional</th>
                <th>Avanzado</th>
              </tr>
            </thead>
            <tbody>
              {features.map((feature) => (
                <tr key={feature.name}>
                  <td><strong>{feature.name}</strong></td>
                  <td>{feature.inicial ? "✓" : "—"}</td>
                  <td>{feature.prof ? "✓" : "—"}</td>
                  <td>{feature.avanz ? "✓" : "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </div>
    </section>
  );
}
