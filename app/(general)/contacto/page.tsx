import styles from "./contacto.module.css";
import ContactForm from "./ContactForm";

export default function ContactPage() {
  return (
    <main className={styles.main}>
      <section className={styles.headerSection}>
        <span className={styles.badge}>Contacto AxoByte</span>
        <h1 className={styles.title}>
          Conectemos tu próxima solución inteligente.
        </h1>
        <p className={styles.subtitle}>
          Cuéntanos sobre tu proyecto de software, plataforma web, integración
          de IA o analítica de datos. Nuestro equipo responde con una propuesta
          clara, técnica y alineada a tus objetivos.
        </p>
      </section>

      <section className={styles.content}>
        {/* FORMULARIO */}
        <div className={styles.formCard}>
          <h2 className={styles.formTitle}>Envíanos un mensaje</h2>
          <p className={styles.formText}>
            Completa el formulario y te contactaremos con una evaluación inicial
            de tu proyecto.
          </p>

          <ContactForm />
        </div>

        {/* INFO LATERAL */}
        <div className={styles.infoSide}>
          <div className={styles.infoCard}>
            <h3>Datos de contacto directo</h3>
            <div className={styles.infoBlock}>
              <span className={styles.label}>Correos</span>
              <a href="mailto:info@axobyte.com">info@axobyte.com</a>
              <a href="mailto:edgar_rebolledo@axobyte.com">
                edgar_rebolledo@axobyte.com
              </a>
              <a href="mailto:alejadro_lama@axobyte.com">
                alejadro_lama@axobyte.com
              </a>
            </div>
            <div className={styles.infoBlock}>
              <span className={styles.label}>Teléfonos (SOLO WHATSAPP)</span>
              <a href="tel:+527226399369">+52 722 639 9369</a>
              <a href="tel:+529513474908">+52 951 347 4908</a>
            </div>
          </div>

          <div className={styles.infoCard}>
            <h3>Proyectos que atendemos</h3>
            <ul className={styles.list}>
              <li>Plataformas web y sistemas internos a medida.</li>
              <li>Automatización de procesos con IA y APIs.</li>
              <li>Dashboards y analítica avanzada de datos.</li>
              <li>Modernización tecnológica y migración a la nube.</li>
            </ul>
          </div>

          <div className={styles.highlightCard}>
            <p className={styles.highlightTitle}>
              ¿Listo para un entorno biónico?
            </p>
            <p className={styles.highlightText}>
              Integramos software, IA y datos en una sola arquitectura para que
              tu empresa tome decisiones con precisión.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
