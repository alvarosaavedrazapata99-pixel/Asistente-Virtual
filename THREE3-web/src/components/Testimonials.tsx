import { Reveal } from "./Reveal";

export function Testimonials() {
  const testimonials = [
    {
      name: "María Fernández",
      role: "Dueña - Raíces Café & Wine",
      text: "Desde que implementamos el bot, nuestros clientes recurrentes subieron 40%. Ahora puedo atender más sin estrés.",
      city: "Pueblo Libre, Lima",
    },
    {
      name: "Juan Rodríguez",
      role: "Gerente - Pastelería Don Juan",
      text: "El sistema de fidelización automatizado nos cambió el negocio. Menos trabajo, más ganancias.",
      city: "San Isidro, Lima",
    },
    {
      name: "Laura Montoya",
      role: "Propietaria - Heladería Artesanal",
      text: "Implementar THREE3 fue la mejor decisión. Nuestros leads se duplicaron en 2 meses.",
      city: "Miraflores, Lima",
    },
  ];

  return (
    <section id="testimonios">
      <div className="w">
        <Reveal className="sh">
          <div>
            <span className="mono">Lo que dicen nuestros clientes</span>
            <h2 style={{ marginTop: 10 }}>Resultados reales</h2>
          </div>
          <p>Mira cómo THREE3 transformó negocios como el tuyo.</p>
        </Reveal>

        <Reveal className="testimonials-grid">
          {testimonials.map((t) => (
            <article key={t.name} className="testimonial">
              <p className="quote">"{t.text}"</p>
              <div className="author">
                <div>
                  <strong>{t.name}</strong>
                  <span className="role">{t.role}</span>
                </div>
                <small className="city">📍 {t.city}</small>
              </div>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
