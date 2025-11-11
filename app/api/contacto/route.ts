import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: Request) {
  try {
    const { nombre, email, empresa, telefono, interes, mensaje } =
      await req.json();

    if (!nombre || !email || !mensaje) {
      return NextResponse.json(
        { error: "Nombre, correo y mensaje son obligatorios." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Correo electrónico inválido." },
        { status: 400 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT),
      secure: process.env.SMTP_SECURE === "true",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    // Opcional: validar conexión SMTP (si hay error, lo veremos en consola)
    await transporter.verify();

    const html = `
      <h2>Nuevo mensaje desde el formulario AxoByte</h2>
      <p><b>Nombre:</b> ${nombre}</p>
      <p><b>Correo:</b> ${email}</p>
      <p><b>Empresa:</b> ${empresa || "No especificada"}</p>
      <p><b>Teléfono:</b> ${telefono || "No especificado"}</p>
      <p><b>Interés:</b> ${interes || "No especificado"}</p>
      <p><b>Mensaje:</b></p>
      <p>${mensaje}</p>
    `;

    await transporter.sendMail({
      from: `"Formulario AxoByte" <${
        process.env.SMTP_FROM || process.env.SMTP_USER
      }>`,
      to: process.env.RECEIVER_EMAIL || process.env.SMTP_USER,
      replyTo: email,
      subject: `Nuevo contacto: ${nombre}`,
      html,
    });

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (error: any) {
    console.error("Error enviando correo de contacto:", error);
    return NextResponse.json(
      {
        error:
          error?.message ||
          "Hubo un problema al enviar el mensaje. Revisa la configuración SMTP.",
      },
      { status: 500 }
    );
  }
}
