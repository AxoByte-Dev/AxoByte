import Image from "next/image";
import styles from "./servicios.module.css";

export default function ServiciosPage() {
  return (
    <main className={styles.main}>
      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <div className={styles.badge}>Servicios AxoByte</div>
          <h1 className={styles.title}>
            Soluciones tecnológicas diseñadas para empresas que necesitan
            resultados.
          </h1>
          <p className={styles.subtitle}>
            En AxoByte combinamos desarrollo de software, sitios web, agentes
            con IA y analítica de datos para construir ecosistemas digitales
            robustos, automatizados y medibles.
          </p>
        </div>

        <div className={styles.heroVisual}>
          <div className={styles.heroImageWrapper}>
            <Image
              src="/img/pagina.jpg"
              alt="Soluciones tecnológicas AxoByte"
              fill
              className={styles.heroImage}
            />
          </div>
          <div className={styles.heroOverlayCard}>
            <p className={styles.overlayLabel}>AxoByte Stack</p>
            <p className={styles.overlayText}>
              Web • Software • IA • Bots • Datos, integrados en una sola
              arquitectura.
            </p>
          </div>
        </div>
      </section>

      {/* SERVICIOS PRINCIPALES */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2>Lo que hacemos</h2>
          <p>
            Diseñamos soluciones completas, desde la interfaz hasta la capa de
            datos y automatización. Nada genérico, nada “plug & pray”:
            arquitectura pensada para tu negocio.
          </p>
        </div>

        <div className={styles.grid}>
          {/* Web */}
          <div className={styles.card}>
            <h3>Páginas web & plataformas</h3>
            <p>
              Sitios y aplicaciones web modernos, rápidos y enfocados en
              conversión y confianza para tu marca.
            </p>
            <ul>
              <li>Landing pages y sitios corporativos.</li>
              <li>Dashboards y paneles administrativos.</li>
              <li>
                Implementación con Next.js, SEO técnico y buenas prácticas.
              </li>
            </ul>
            <div className={styles.cardImageWrapper}>
              <Image
                src="/img/web.jpg"
                alt="Diseño y desarrollo web AxoByte"
                fill
                className={styles.cardImage}
              />
            </div>
          </div>

          {/* Software */}
          <div className={styles.card}>
            <h3>Desarrollo de software a medida</h3>
            <p>
              Sistemas internos, APIs y herramientas específicas para tus
              procesos, hechos para durar.
            </p>
            <ul>
              <li>
                Arquitecturas escalables: microservicios, APIs REST/GraphQL.
              </li>
              <li>
                Integración con sistemas existentes y herramientas de terceros.
              </li>
              <li>Seguridad, monitoreo y documentación técnica clara.</li>
            </ul>
            <div className={styles.cardImageWrapper}>
              <Image
                src="/img/softwaredev.jpg"
                alt="Desarrollo de software a medida AxoByte"
                fill
                className={styles.cardImage}
              />
            </div>
          </div>

          {/* Agentes IA */}
          <div className={styles.card}>
            <h3>Agentes & bots con IA</h3>
            <p>
              Automatiza atención, soporte y flujos internos con agentes
              inteligentes entrenados con tu información.
            </p>
            <ul>
              <li>Chatbots para clientes en web, WhatsApp o redes.</li>
              <li>
                Asistentes internos para equipos de ventas, soporte o
                operaciones.
              </li>
              <li>
                Integración con tus bases de datos, CRMs y sistemas internos.
              </li>
            </ul>
            <div className={styles.cardImageWrapper}>
              <Image
                src="/img/IABOT.jpg"
                alt="Agentes y bots con IA desarrollados por AxoByte"
                fill
                className={styles.cardImage}
              />
            </div>
          </div>

          {/* Datos */}
          <div className={styles.card}>
            <h3>Análisis de datos & observabilidad</h3>
            <p>
              Conecta tus fuentes de datos y obtén visibilidad real para decidir
              con números, no con intuición.
            </p>
            <ul>
              <li>ETL, limpieza y modelado de datos.</li>
              <li>Dashboards ejecutivos con KPIs claros.</li>
              <li>Alertas, monitoreo e insights accionables.</li>
            </ul>
            <div className={styles.cardImageWrapper}>
              <Image
                src="/img/analisisdata.jpg"
                alt="Analítica y dashboards AxoByte"
                fill
                className={styles.cardImage}
              />
            </div>
          </div>
        </div>
      </section>

      {/* CÓMO TRABAJAMOS */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2>Nuestro enfoque de trabajo</h2>
          <p>
            Menos improvisación, más claridad. Nos integramos a tu operación con
            una metodología transparente, enfocada en tiempos realistas y
            entregables medibles.
          </p>
        </div>

        <div className={styles.stepsGrid}>
          <div className={styles.step}>
            <span>01</span>
            <p>
              Diagnóstico técnico y de negocio: entendemos contexto, flujos y
              objetivos.
            </p>
          </div>
          <div className={styles.step}>
            <span>02</span>
            <p>
              Diseño de arquitectura y propuesta clara: alcance, tiempos y
              tecnología.
            </p>
          </div>
          <div className={styles.step}>
            <span>03</span>
            <p>
              Desarrollo iterativo con validaciones constantes y comunicación
              directa.
            </p>
          </div>
          <div className={styles.step}>
            <span>04</span>
            <p>Despliegue, monitoreo y evolución continua basada en datos.</p>
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className={styles.ctaSection}>
        <div className={styles.ctaCard}>
          <h2>¿Listo para construir tu próximo proyecto con AxoByte?</h2>
          <p>
            Cuéntanos qué necesitas: desde una landing optimizada hasta un
            ecosistema completo con IA, bots y analítica. Diseñamos la solución
            a la medida.
          </p>
          <a href="/contacto" className={styles.ctaBtn}>
            Hablar con AxoByte
          </a>
        </div>
      </section>
    </main>
  );
}
