import { Reveal } from "./Reveal";

export function Security() {
  return (
    <section id="security" className="security">
      <div className="w">
        <Reveal className="sh">
          <div>
            <span className="mono">Seguridad y confianza</span>
            <h2 style={{ marginTop: 10 }}>Tus datos están protegidos</h2>
          </div>
          <p>Cumplimos con las normas de privacidad y seguridad peruana. Encriptación de punta a punta, respaldos automáticos y cero compartición de datos.</p>
        </Reveal>
        <Reveal className="security-grid">
          <article>
            <h3>🔒 Encriptación TLS</h3>
            <p>Todas las conexiones son cifradas. Tus datos viajan protegidos.</p>
          </article>
          <article>
            <h3>📋 Ley N.º 29733</h3>
            <p>Cumplimos la ley de protección de datos personales peruana.</p>
          </article>
          <article>
            <h3>💾 Respaldos automáticos</h3>
            <p>Tus datos de clientes respaldados diariamente, recuperables en cualquier momento.</p>
          </article>
          <article>
            <h3>🤖 Transparencia IA</h3>
            <p>El bot se identifica como asistente virtual. Nada se oculta.</p>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
