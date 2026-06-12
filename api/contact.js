import nodemailer from "nodemailer";
import { existsSync, readFileSync } from "node:fs";

function loadLocalEnv() {
  if (process.env.SMTP_HOST && process.env.SMTP_PORT && process.env.SMTP_USER && process.env.SMTP_PASS) {
    return;
  }

  if (!existsSync(".env.local")) {
    return;
  }

  const lines = readFileSync(".env.local", "utf8").split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#") || !trimmed.includes("=")) {
      continue;
    }

    const index = trimmed.indexOf("=");
    const key = trimmed.slice(0, index).trim();
    const value = trimmed.slice(index + 1).trim().replace(/^['"]|['"]$/g, "");
    if (key && !process.env[key]) {
      process.env[key] = value;
    }
  }
}

loadLocalEnv();

const contactTo = process.env.CONTACT_TO || "inovent.it@gmail.com";

function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function createTransporter() {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;

  if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASS) {
    throw new Error("Missing SMTP configuration.");
  }

  return nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT),
    secure: Number(SMTP_PORT) === 465,
    auth: {
      user: SMTP_USER,
      pass: SMTP_PASS,
    },
  });
}

export default async function handler(request, response) {
  if (request.method !== "POST") {
    response.setHeader("Allow", ["POST"]);
    return response.status(405).json({ message: "Method not allowed" });
  }

  const { name, email, service, message } = request.body || {};

  if (!name || !email || !message) {
    return response.status(400).json({
      message: "Please provide name, email, and message.",
    });
  }

  try {
    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeService = escapeHtml(service || "General inquiry");
    const safeMessage = escapeHtml(message).replaceAll("\n", "<br />");
    const transporter = createTransporter();

    await transporter.sendMail({
      from: `"Inovent Website" <${process.env.SMTP_USER}>`,
      to: contactTo,
      replyTo: email,
      subject: `New Inovent inquiry: ${service || "General inquiry"}`,
      text: [
        "New message from Inovent website",
        "",
        `Name: ${name}`,
        `Email: ${email}`,
        `Service: ${service || "General inquiry"}`,
        "",
        "Message:",
        message,
      ].join("\n"),
      html: `
        <div style="font-family:Arial,sans-serif;line-height:1.6;color:#0b1724">
          <h2 style="margin:0 0 16px;color:#0a7cff">New message from Inovent website</h2>
          <p><strong>Name:</strong> ${safeName}</p>
          <p><strong>Email:</strong> ${safeEmail}</p>
          <p><strong>Service:</strong> ${safeService}</p>
          <div style="margin-top:18px;padding:16px;border-left:4px solid #21d7ff;background:#f2f8ff">
            <strong>Message</strong>
            <p style="margin-bottom:0">${safeMessage}</p>
          </div>
        </div>
      `,
    });

    return response.status(200).json({
      message: "Thanks for contacting Inovent. Your message has been sent successfully.",
    });
  } catch (error) {
    console.error("Contact email failed:", error);
    return response.status(500).json({
      message: "Message could not be sent right now. Please contact Inovent by phone or email.",
    });
  }
}
