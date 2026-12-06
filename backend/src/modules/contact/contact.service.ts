import nodemailer from "nodemailer";
import { config } from "../../config/env.js";

type ContactMessage = { name: string; email: string; message: string };

export const sendContactMessage = async ({ name, email, message }: ContactMessage) => {
  if (!config.smtpUser || !config.smtpPassword || !config.contactRecipient) {
    throw new Error("Contact email is not configured.");
  }

  const transporter = nodemailer.createTransport({
    host: config.smtpHost,
    port: config.smtpPort,
    secure: true,
    auth: { user: config.smtpUser, pass: config.smtpPassword },
  });

  await transporter.sendMail({
    from: { name: "Portfolio contact form", address: config.smtpUser },
    to: config.contactRecipient,
    replyTo: { name, address: email },
    subject: "New message from your portfolio",
    text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
  });

  // The primary message is already delivered. A failed auto-reply must not
  // turn the request into an error that encourages the visitor to resubmit.
  try {
    await transporter.sendMail({
      from: { name: "Bartosz Krawczyk", address: config.smtpUser },
      to: { name, address: email },
      subject: "Potwierdzenie otrzymania wiadomości / Message received",
      text: [
        `Cześć ${name},`,
        "",
        "Dziękuję za wiadomość. Dotarła do mnie i odpowiem, gdy tylko będę mógł.",
        "",
        `Hi ${name},`,
        "",
        "Thanks for your message. I have received it and will get back to you as soon as I can.",
        "",
        "Bartosz Krawczyk",
      ].join("\n"),
      headers: {
        "Auto-Submitted": "auto-replied",
        "X-Auto-Response-Suppress": "All",
      },
    });
  } catch (error) {
    console.error("Contact confirmation email could not be sent:", error);
  }
};
