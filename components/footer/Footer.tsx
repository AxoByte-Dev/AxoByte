import Image from "next/image";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.wrap}>
        {/* BRAND */}
        <div className={styles.brand}>
          <div className={styles.logoWrapper}>
            <Image
              src="/img/logo_sf.png"
              alt="AxoByte"
              fill
              className={styles.logoImg}
            />
          </div>
          <div>
            <p className={styles.brandName}>AxoByte</p>
            <p className={styles.brandTag}>
              Tecnología que evoluciona contigo: Software, Web, IA & Data.
            </p>
          </div>
        </div>

        {/* CONTACTO */}
        <div className={styles.contact}>
          <h4>Contacto</h4>
          <div className={styles.block}>
            <span className={styles.label}>Correos</span>
            <a href="mailto:edgar_rebolledo@axobyte.com">
              edgar_rebolledo@axobyte.com
            </a>
            <a href="mailto:alejandro_lama@axobyte.com">
              alejandro_lama@axobyte.com
            </a>
          </div>
          <div className={styles.block}>
            <span className={styles.label}>Teléfonos (SOLO WHATSAPP)</span>
            <a href="tel:+52 722 639 9369">+52 722 639 9369</a>
            <a href="tel:+52 951 347 4908">+52 951 347 4908</a>
          </div>
        </div>

        {/* REDES / ESPACIO RESERVADO */}
        <div className={styles.social}>
          <h4>Conecta con AxoByte</h4>
          <p className={styles.socialText}>
            Próximamente nuestros canales oficiales: comunidad, updates técnicos
            y lanzamientos.
          </p>
          <div className={styles.socialIcons}>
            <a
              href="https://github.com/AxoByte-Dev"
              aria-label="GitHub AxoByte"
            >
              GH
            </a>
            <a
              href="https://www.instagram.com/axo.byte/?utm_source=ig_web_button_share_sheet"
              aria-label="Instagram AxoByte"
            >
              IG
            </a>
          </div>
        </div>
      </div>

      {/* LINEA INFERIOR */}
      <div className={styles.bottom}>
        <span>
          © {new Date().getFullYear()} AxoByte. Todos los derechos reservados.
        </span>
        <span className={styles.subtle}>
          Arquitectura segura • IA responsable • Datos accionables
        </span>
      </div>
    </footer>
  );
}
