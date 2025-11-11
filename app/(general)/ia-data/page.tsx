import Image from "next/image";
import styles from "./ia-data.module.css";

export default function IaDataPage() {
  return (
    <main className={styles.main}>
      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <div className={styles.badge}>IA & Data by AxoByte</div>
          <h1 className={styles.title}>
            Inteligencia artificial y datos que realmente trabajan para tu
            negocio.
          </h1>
          <p className={styles.subtitle}>
            Diseñamos agentes, automatizaciones y dashboards claros, conectados
            a tus sistemas y a tus objetivos, no solo a la tendencia.
          </p>
        </div>

        <div className={styles.heroVisual}>
          <div className={styles.heroImageWrapper}>
            <Image
              src="/img/ainueva.jpg" // reemplaza con tu asset
              alt="IA y datos conectados"
              fill
              className={styles.heroImage}
            />
          </div>
        </div>
      </section>

      {/* IA: TRES BLOQUES CLAROS */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2>IA que se integra, no que estorba</h2>
          <p>
            Implementamos modelos y agentes donde tienen impacto directo:
            soporte, operación, ventas y toma de decisiones.
          </p>
        </div>

        <div className={styles.iaGrid}>
          <div className={styles.iaCard}>
            <h3>Agentes & bots inteligentes</h3>
            <p>
              Chatbots conectados a tu documentación, sistemas y flujos internos
              para responder y ejecutar tareas, no solo chatear.
            </p>
          </div>

          <div className={styles.iaCard}>
            <h3>Automatización con IA</h3>
            <p>
              Clasificación de tickets, ruteo de leads, lectura de documentos y
              tareas repetitivas delegadas a modelos bien entrenados.
            </p>
          </div>

          <div className={styles.iaCard}>
            <h3>IA dentro de tu software</h3>
            <p>
              Sugerencias, resumen, búsqueda semántica y ayuda contextual
              integradas directo en tus herramientas internas.
            </p>
          </div>
        </div>
      </section>

      {/* DATA: DOS BLOQUES + IMAGEN */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2>Datos visibles, decisiones simples</h2>
          <p>
            Tomamos la información que ya tienes, la ordenamos y la mostramos en
            dashboards accionables para tu equipo.
          </p>
        </div>

        <div className={styles.dataLayout}>
          <div className={styles.dataCol}>
            <div className={styles.dataCard}>
              <h3>Arquitectura & pipelines</h3>
              <p>
                Conectamos tus fuentes: sistemas internos, CRMs, hojas, APIs.
                Limpiamos, unificamos y dejamos tu dato listo para usar.
              </p>
            </div>
            <div className={styles.dataCard}>
              <h3>Dashboards ejecutivos</h3>
              <p>
                KPIs claros para dirección y operación: performance, ventas,
                soporte, funnels y alertas clave.
              </p>
            </div>
          </div>

          <div className={styles.dataVisual}>
            <div className={styles.dataImageWrapper}>
              <Image
                src="/img/dash.jpg" // reemplaza con gráfico/dashboard
                alt="Dashboard de datos AxoByte"
                fill
                className={styles.dataImage}
              />
            </div>
          </div>
        </div>
      </section>

      {/* MINI BAND + PROCESO SIMPLE */}
      <section className={styles.band}>
        <p>
          Tomamos tus datos, identificamos dónde la IA aporta valor y entregamos
          algo medible en semanas, no en eternos “labs”.
        </p>
      </section>

      {/* CTA FINAL */}
      <section className={styles.ctaSection}>
        <div className={styles.ctaCard}>
          <h2>¿Quieres probar IA & Data en un caso real de tu empresa?</h2>
          <p>
            Te ayudamos a definir un piloto concreto: un agente, un flujo
            automatizado o un dashboard que demuestre impacto rápido.
          </p>
          <a href="/contacto" className={styles.ctaBtn}>
            Diseñar un piloto con AxoByte
          </a>
        </div>
      </section>
    </main>
  );
}
