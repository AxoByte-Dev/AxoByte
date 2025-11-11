"use client";

import { useState } from "react";
import styles from "./contacto.module.css";

type Status = "idle" | "loading" | "success" | "error";

type FormState = {
  nombre: string;
  email: string;
  empresa: string;
  telefono: string;
  interes: string;
  mensaje: string;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

const initialForm: FormState = {
  nombre: "",
  email: "",
  empresa: "",
  telefono: "",
  interes: "",
  mensaje: "",
};

export default function ContactForm() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const validate = (values: FormState): FormErrors => {
    const newErrors: FormErrors = {};

    if (!values.nombre.trim()) {
      newErrors.nombre = "Ingresa tu nombre.";
    } else if (values.nombre.trim().length < 3) {
      newErrors.nombre = "El nombre debe tener al menos 3 caracteres.";
    }

    if (!values.email.trim()) {
      newErrors.email = "Ingresa tu correo.";
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
      if (!emailRegex.test(values.email.trim())) {
        newErrors.email = "Ingresa un correo válido.";
      }
    }

    if (values.telefono.trim()) {
      const digits = values.telefono.replace(/[^\d]/g, "");
      if (digits.length < 8) {
        newErrors.telefono =
          "Ingresa un teléfono válido o deja el campo vacío.";
      }
    }

    if (!values.mensaje.trim()) {
      newErrors.mensaje = "Cuéntanos un poco sobre tu proyecto.";
    } else if (values.mensaje.trim().length < 20) {
      newErrors.mensaje = "Agrega más contexto (mínimo ~20 caracteres).";
    }

    return newErrors;
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    const updated = { ...form, [name]: value };
    setForm(updated);

    // Validación por campo en tiempo real
    const fieldErrors = validate(updated);
    setErrors((prev) => ({
      ...prev,
      [name]: fieldErrors[name as keyof FormState],
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    const validationErrors = validate(form);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setStatus("error");
      setErrorMsg("Revisa los campos marcados.");
      return;
    }

    try {
      const res = await fetch("/api/contacto", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || "No se pudo enviar el mensaje.");
      }

      setStatus("success");
      setForm(initialForm);
      setErrors({});
    } catch (err: any) {
      console.error(err);
      setStatus("error");
      setErrorMsg(err.message || "Ocurrió un problema al enviar tu mensaje.");
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.fieldGroup}>
        <label htmlFor="nombre">Nombre completo</label>
        <input
          id="nombre"
          name="nombre"
          type="text"
          placeholder="Ej. Juan Pérez"
          value={form.nombre}
          onChange={handleChange}
        />
        {errors.nombre && <p className={styles.errorMsg}>{errors.nombre}</p>}
      </div>

      <div className={styles.fieldRow}>
        <div className={styles.fieldGroup}>
          <label htmlFor="email">Correo electrónico</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="tu@empresa.com"
            value={form.email}
            onChange={handleChange}
          />
          {errors.email && <p className={styles.errorMsg}>{errors.email}</p>}
        </div>
        <div className={styles.fieldGroup}>
          <label htmlFor="empresa">Empresa (opcional)</label>
          <input
            id="empresa"
            name="empresa"
            type="text"
            placeholder="Nombre de tu empresa"
            value={form.empresa}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className={styles.fieldRow}>
        <div className={styles.fieldGroup}>
          <label htmlFor="telefono">Teléfono / WhatsApp</label>
          <input
            id="telefono"
            name="telefono"
            type="tel"
            placeholder="+52 ..."
            value={form.telefono}
            onChange={handleChange}
          />
          {errors.telefono && (
            <p className={styles.errorMsg}>{errors.telefono}</p>
          )}
        </div>
        <div className={styles.fieldGroup}>
          <label htmlFor="interes">Interés principal</label>
          <select
            id="interes"
            name="interes"
            value={form.interes}
            onChange={handleChange}
          >
            <option value="">Selecciona una opción</option>
            <option value="software">Desarrollo de software</option>
            <option value="web">Desarrollo web</option>
            <option value="ia">Inteligencia artificial</option>
            <option value="data">Analítica de datos</option>
            <option value="bots">Bots / Automatización</option>
            <option value="otro">Otro / No estoy seguro</option>
          </select>
        </div>
      </div>

      <div className={styles.fieldGroup}>
        <label htmlFor="mensaje">Cuéntanos sobre tu proyecto</label>
        <textarea
          id="mensaje"
          name="mensaje"
          rows={5}
          placeholder="Describe tu idea, problema o necesidades técnicas..."
          value={form.mensaje}
          onChange={handleChange}
        />
        {errors.mensaje && <p className={styles.errorMsg}>{errors.mensaje}</p>}
      </div>

      {errorMsg && status === "error" && (
        <p className={styles.errorMsg}>{errorMsg}</p>
      )}

      {status === "success" && (
        <p className={styles.successMsg}>
          ✅ Mensaje enviado correctamente. Te contactaremos pronto.
        </p>
      )}

      <button
        type="submit"
        className={styles.submitBtn}
        disabled={status === "loading"}
      >
        {status === "loading" ? "Enviando..." : "Enviar mensaje"}
      </button>

      <p className={styles.footNote}>
        Tus datos serán utilizados únicamente para responder a tu solicitud.
      </p>
    </form>
  );
}
