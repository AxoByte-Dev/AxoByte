// app/page.tsx
import Image from "next/image";
import styles from "./inicio.module.css";

export default function HomePage() {
  return (
    <main className={styles.main}>
      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <span className={styles.badge}>
            AxoByte • Software, IA & Data Intelligence
          </span>
          <h1 className={styles.title}>
            Tecnología que evoluciona
            <span className={styles.highlight}> contigo.</span>
          </h1>
          <p className={styles.subtitle}>
            Diseñamos soluciones digitales inteligentes: desarrollo de software
            a medida, sitios web de alto rendimiento, modelos de inteligencia
            artificial y analítica de datos que impulsa decisiones reales.
          </p>
          <div className={styles.heroActions}>
            <a href="/contacto" className={styles.primaryBtn}>
              Agenda una consultoría
            </a>
            <a href="/nosotros" className={styles.secondaryBtn}>
              Conoce AxoByte
            </a>
          </div>
          <div className={styles.heroMetrics}>
            <div>
              <span className={styles.metricNumber}>+99.9%</span>
              <span className={styles.metricLabel}>
                Disponibilidad de servicios
              </span>
            </div>
            <div>
              <span className={styles.metricNumber}>+10</span>
              <span className={styles.metricLabel}>Soluciones integradas</span>
            </div>
            <div>
              <span className={styles.metricNumber}>IA Ready</span>
              <span className={styles.metricLabel}>
                Modelos listos para producción
              </span>
            </div>
          </div>
        </div>

        <div className={styles.heroVisual}>
          <div className={styles.glassCard}>
            <p className={styles.glassLabel}>Monitoreo en tiempo real</p>
            <p className={styles.glassValue}>Sistemas • IA • Datos</p>
          </div>
          <div className={styles.codeBlock}>
            <p>// AxoByte Pipeline</p>
            <p>data → limpieza → modelo IA → dashboard</p>
            <p>deploy seguro con CI/CD ✓</p>
          </div>
          <div className={styles.logoOrb}>
            <Image
              src="/img/logo_sf.png"
              alt="AxoByte Logo"
              fill
              className={styles.logoImg}
            />
          </div>
        </div>
      </section>

      {/* SERVICIOS CLAVE */}
      <section className={styles.services}>
        <div className={styles.sectionHeader}>
          <h2>Soluciones que conectan código, datos e inteligencia</h2>
          <p>
            Unimos arquitectura de software, interfaces modernas, modelos de IA
            y analítica avanzada para construir ecosistemas digitales completos.
          </p>
        </div>

        <div className={styles.grid}>
          <div className={styles.card}>
            <h3>Desarrollo de Software a Medida</h3>
            <p>
              Aplicaciones robustas, escalables y seguras diseñadas para
              automatizar procesos, optimizar operaciones y crecer con tu
              negocio.
            </p>
            <ul>
              <li>Microservicios, APIs REST / GraphQL</li>
              <li>Integración con sistemas internos</li>
              <li>Arquitecturas escalables en la nube</li>
            </ul>
          </div>

          <div className={styles.card}>
            <h3>Desarrollo Web & Experiencia Digital</h3>
            <p>
              Sitios y plataformas web ultra rápidas, responsive y orientadas a
              conversión con enfoque en experiencia de usuario.
            </p>
            <ul>
              <li>Landing pages, portales corporativos, dashboards</li>
              <li>Next.js, React, diseño moderno</li>
              <li>SEO técnico y buenas prácticas</li>
            </ul>
          </div>

          <div className={styles.card}>
            <h3>Inteligencia Artificial Aplicada</h3>
            <p>
              Modelos inteligentes enfocados en casos reales: automatización,
              clasificación, predicciones y asistentes virtuales.
            </p>
            <ul>
              <li>Chatbots y asistentes internos</li>
              <li>Modelos de recomendación y scoring</li>
              <li>Integración con tus flujos actuales</li>
            </ul>
          </div>

          <div className={styles.card}>
            <h3>Analítica & Data-Driven Decisions</h3>
            <p>
              Convertimos tus datos en tableros claros, indicadores clave y
              reportes ejecutivos para decisiones estratégicas.
            </p>
            <ul>
              <li>ETL, limpieza y modelado de datos</li>
              <li>Dashboards interactivos</li>
              <li>Alertas y monitoreo inteligente</li>
            </ul>
          </div>
        </div>
      </section>

      {/* SECCIÓN DESTACADO / PROCESO */}
      <section className={styles.process}>
        <div className={styles.processContent}>
          <h2>De la idea al despliegue, todo en un solo equipo.</h2>
          <p>
            En AxoByte trabajamos con una metodología técnica y clara:
            entendemos tu operación, diseñamos una arquitectura sólida,
            desarrollamos, integramos IA donde aporta valor real y desplegamos
            en entornos seguros.
          </p>
          <div className={styles.steps}>
            <div className={styles.step}>
              <span>01</span>
              <p>Descubrimiento & análisis de requerimientos.</p>
            </div>
            <div className={styles.step}>
              <span>02</span>
              <p>Arquitectura, diseño UX/UI y prototipado.</p>
            </div>
            <div className={styles.step}>
              <span>03</span>
              <p>Desarrollo, integración, pruebas automatizadas.</p>
            </div>
            <div className={styles.step}>
              <span>04</span>
              <p>Despliegue, monitoreo continuo y mejora evolutiva.</p>
            </div>
          </div>
        </div>

        <div className={styles.processSide}>
          <div className={styles.techCard}>
            <p className={styles.techLabel}>Stack AxoByte</p>
            <p className={styles.techList}>
              Next.js • React • Node.js • Python • FastAPI • Django • SQL/NoSQL
              • Docker • Cloud • IA
            </p>
          </div>
          <div className={styles.ctaBox}>
            <p>¿Listo para llevar tu sistema a nivel biónico?</p>
            <a href="/contacto" className={styles.primaryBtn}>
              Hablemos de tu proyecto
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
