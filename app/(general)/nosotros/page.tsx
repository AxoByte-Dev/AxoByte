import Image from "next/image";
import styles from "./nosotros.module.css";

export default function NosotrosPage() {
  return (
    <main className={styles.main}>
      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <div className={styles.badge}>Sobre AxoByte</div>
          <h1 className={styles.title}>
            Un equipo técnico creando soluciones tecnológicas para negocios.
          </h1>
          <p className={styles.subtitle}>
            En AxoByte unimos desarrollo de software, plataformas web,
            inteligencia artificial, automatización y bots para construir
            sistemas sólidos, medibles y listos para escalar. Nuestro enfoque es
            simple: un proyecto solido, más resultados.
          </p>
        </div>

        <div className={styles.heroVisual}>
          <div className={styles.heroImageWrapper}>
            <Image
              src="/img/software.jpg"
              alt="Entorno tecnológico de AxoByte"
              fill
              className={styles.heroImage}
            />
          </div>
          <div className={styles.heroOverlayCard}>
            <p className={styles.overlayLabel}>AxoByte en una frase</p>
            <p className={styles.overlayText}>
              Ingeniería seria, visión de negocio y tecnología lista para
              producción.
            </p>
          </div>
        </div>
      </section>

      {/* QUIÉNES SOMOS */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2>Quiénes somos</h2>
          <p>
            AxoByte nace para cubrir una necesidad clara: empresas que requieren
            soluciones tecnológicas confiables, bien pensadas y sin promesas
            vacías. Somos un equipo de desarrollo, arquitectura e IA que diseña,
            implementa y acompaña soluciones completas: backend, frontend, datos
            y automatización.
          </p>
        </div>

        <div className={styles.columns}>
          <div className={styles.textBlock}>
            <h3>Nuestra visión</h3>
            <p>
              Convertirnos en el aliado técnico de referencia para empresas que
              quieren procesos claros, sistemas estables y decisiones impulsadas
              por datos. No hacemos implementaciones genéricas: cada solución se
              ajusta al contexto, operación y etapa de tu negocio.
            </p>
            <p>
              El ajolote biónico simboliza lo que buscamos: adaptación,
              resiliencia y evolución constante sin perder estabilidad.
            </p>
          </div>

          <div className={styles.textBlock}>
            <h3>Qué queremos lograr</h3>
            <ul className={styles.list}>
              <li>Crear software robusto que resuelva problemas concretos.</li>
              <li>
                Implementar IA útil: asistentes, modelos y automatizaciones
                accionables.
              </li>
              <li>
                Desarrollar bots y flujos automatizados que ahorren tiempo al
                equipo.
              </li>
              <li>
                Construir sitios y plataformas web rápidos, seguros y orientados
                a resultados.
              </li>
              <li>
                Centralizar y visualizar datos para decisiones estratégicas en
                tiempo real.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* EQUIPO & CEOS */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2>Nuestro equipo</h2>
          <p>
            Detrás de AxoByte hay personas técnicas que escriben el código,
            diseñan la arquitectura y hablan directamente contigo. Sin capas
            innecesarias, sin perder tiempo.
          </p>
        </div>

        {/* FOTO EQUIPO */}
        <div className={styles.teamWrapper}>
          <div className={styles.teamImageCard}>
            <Image
              src="/img/logo_sf.png"
              alt="Equipo de desarrollo de AxoByte"
              fill
              className={styles.teamImage}
            />
          </div>
          <p className={styles.teamNote}>
            Un equipo compacto, enfocado y especializado en desarrollo, IA,
            automatización y data.
          </p>
        </div>

        {/* CEOS */}
        <div className={styles.ceoGrid}>
          {/* CEO 1 */}
          <div className={styles.ceoCard}>
            <div className={styles.ceoPhotoWrapper}>
              <Image
                src="/img/AL.jpg"
                alt="CEO AxoByte"
                fill
                className={styles.ceoPhoto}
              />
            </div>
            <h3 className={styles.ceoName}>Alejandro Lama</h3>
            <p className={styles.ceoRole}>Co-Founder & CEO Técnico</p>
            <p className={styles.ceoText}>
              Enfocado en arquitectura de software, automatización y diseño de
              soluciones escalables para entornos empresariales exigentes.
            </p>
            <div className={styles.ceoLinks}>
              <a
                href="https://www.instagram.com/alejandro.dev_/"
                target="_blank"
                rel="noreferrer"
              >
                Instagram
              </a>
              <a
                href="https://www.linkedin.com/in/manuel-alejandro-lama-galindo/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </a>
            </div>
          </div>

          {/* CEO 2 */}
          <div className={styles.ceoCard}>
            <div className={styles.ceoPhotoWrapper}>
              <Image
                src="/img/AR.jpg" // foto CEO 2
                alt="CEO AxoByte"
                fill
                className={styles.ceoPhoto}
              />
            </div>
            <h3 className={styles.ceoName}>Edgar Rebolledo</h3>
            <p className={styles.ceoRole}>Co-Founder & CEO Operaciones</p>
            <p className={styles.ceoText}>
              Encargado de conectar la estrategia del cliente con la ejecución
              técnica, asegurando claridad, tiempos realistas y acompañamiento
              cercano.
            </p>
            <div className={styles.ceoLinks}>
              <a
                href="https://www.instagram.com/rebolledo.wav/"
                target="_blank"
                rel="noreferrer"
              >
                Instagram
              </a>
              <a
                href="https://www.linkedin.com/in/edgar-rebolledo-66200914b/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SOLUCIONES & IMÁGENES EMPRESA */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2>Lo que construimos en AxoByte</h2>
          <p>
            Diseñamos soluciones que conectan sistemas, datos y automatización
            para que tu operación funcione como un entorno biónico: eficiente,
            observable y controlado.
          </p>
        </div>

        <div className={styles.solutionsLayout}>
          <div className={styles.solutionsList}>
            <h3>Soluciones clave</h3>
            <ul className={styles.list}>
              <li>
                Software a medida: ERPs ligeros, paneles internos, APIs,
                microservicios.
              </li>
              <li>
                Plataformas y sitios web: corporativos, landing pages,
                dashboards y portales administrables.
              </li>
              <li>
                IA & automatización: chatbots, asistentes internos,
                clasificación inteligente, flujos automáticos.
              </li>
              <li>
                Bots para operación y soporte: WhatsApp, redes, integraciones
                con herramientas internas.
              </li>
              <li>
                Analítica de datos: ETL, dashboards, KPIs y monitoreo para
                decisiones ejecutivas.
              </li>
            </ul>
          </div>

          {/* DOS IMÁGENES EMPRESA */}
          <div className={styles.companyImages}>
            <div className={styles.companyImageCard}>
              <Image
                src="/img/analisis.jpg"
                alt="Dashboards y analítica desarrollados por AxoByte"
                fill
                className={styles.companyImage}
              />
            </div>
            <div className={styles.companyImageCard}>
              <Image
                src="/img/ia.jpg"
                alt="Automatización e IA aplicada por AxoByte"
                fill
                className={styles.companyImage}
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className={styles.ctaSection}>
        <div className={styles.ctaCard}>
          <h2>
            ¿Listos para llevar su sistema al siguiente nivel con AxoByte?
          </h2>
          <p>
            Si buscas un equipo que combine código, IA, automatización y datos
            con enfoque serio, hablemos. Diseñamos soluciones que no solo se ven
            bien: funcionan.
          </p>
          <a href="/contacto" className={styles.ctaBtn}>
            Agendar una llamada
          </a>
        </div>
      </section>
    </main>
  );
}
