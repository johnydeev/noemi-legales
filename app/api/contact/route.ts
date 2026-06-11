import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

// Forzamos runtime Node.js (Nodemailer no funciona en el Edge runtime)
export const runtime = "nodejs";

interface ContactPayload {
  nombre?: string;
  apellido?: string;
  email?: string;
  telefono?: string;
  asunto?: string;
  mensaje?: string;
}

// Escapa caracteres HTML para evitar inyección en el cuerpo del mail
function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;

    const nombre = body.nombre?.trim() ?? "";
    const apellido = body.apellido?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const telefono = body.telefono?.trim() ?? "";
    const asunto = body.asunto?.trim() ?? "";
    const mensaje = body.mensaje?.trim() ?? "";

    // Validación de campos requeridos
    if (!nombre || !apellido || !email || !telefono || !asunto || !mensaje) {
      return NextResponse.json(
        { success: false, error: "Todos los campos son obligatorios." },
        { status: 400 }
      );
    }

    // Validación básica de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, error: "El email ingresado no es válido." },
        { status: 400 }
      );
    }

    const gmailUser = process.env.GMAIL_USER;
    const gmailAppPassword = process.env.GMAIL_APP_PASSWORD;

    if (!gmailUser || !gmailAppPassword) {
      console.error(
        "Faltan las variables de entorno GMAIL_USER y/o GMAIL_APP_PASSWORD."
      );
      return NextResponse.json(
        {
          success: false,
          error: "El servicio de correo no está configurado correctamente.",
        },
        { status: 500 }
      );
    }

    // Transporte SMTP de Gmail con contraseña de aplicación
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: gmailUser,
        pass: gmailAppPassword,
      },
    });

    const html = `
      <div style="font-family: Arial, Helvetica, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e5e5e5; border-radius: 8px; overflow: hidden;">
        <div style="background-color: #1A1A1A; padding: 24px 32px;">
          <h1 style="margin: 0; color: #C9A84C; font-size: 22px;">Noemi Legales</h1>
          <p style="margin: 4px 0 0; color: #ffffff; font-size: 14px;">Nueva consulta desde el sitio web</p>
        </div>
        <div style="padding: 32px;">
          <table style="width: 100%; border-collapse: collapse; font-size: 15px; color: #1A1A1A;">
            <tr>
              <td style="padding: 8px 0; font-weight: bold; width: 130px;">Nombre</td>
              <td style="padding: 8px 0;">${escapeHtml(nombre)} ${escapeHtml(apellido)}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: bold;">Email</td>
              <td style="padding: 8px 0;"><a href="mailto:${escapeHtml(email)}" style="color: #1A1A1A;">${escapeHtml(email)}</a></td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: bold;">Teléfono</td>
              <td style="padding: 8px 0;">${escapeHtml(telefono)}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: bold;">Asunto</td>
              <td style="padding: 8px 0;">${escapeHtml(asunto)}</td>
            </tr>
          </table>
          <div style="margin-top: 24px; padding-top: 24px; border-top: 2px solid #C9A84C;">
            <p style="font-weight: bold; color: #1A1A1A; margin: 0 0 8px;">Mensaje</p>
            <p style="color: #333333; line-height: 1.6; white-space: pre-wrap; margin: 0;">${escapeHtml(mensaje)}</p>
          </div>
        </div>
        <div style="background-color: #F7F5F0; padding: 16px 32px; font-size: 12px; color: #777777;">
          Este correo fue enviado automáticamente desde el formulario de contacto de Noemi Legales.
        </div>
      </div>
    `;

    await transporter.sendMail({
      from: `"Noemi Legales - Web" <${gmailUser}>`,
      to: gmailUser, // El estudio recibe la consulta en su propio correo
      replyTo: email, // Responder va directo a quien completó el formulario
      subject: `[Noemi Legales] Consulta: ${asunto}`,
      html,
      text:
        `Nueva consulta desde el sitio web de Noemi Legales\n\n` +
        `Nombre: ${nombre} ${apellido}\n` +
        `Email: ${email}\n` +
        `Teléfono: ${telefono}\n` +
        `Asunto: ${asunto}\n\n` +
        `Mensaje:\n${mensaje}`,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error al enviar el correo de contacto:", error);
    return NextResponse.json(
      {
        success: false,
        error: "No se pudo enviar la consulta. Intentá nuevamente más tarde.",
      },
      { status: 500 }
    );
  }
}
