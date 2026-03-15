import nodemailer from "nodemailer";

const smtpHost = process.env.SMTP_HOST;
const smtpPort = Number(process.env.SMTP_PORT || 587);
const smtpUser = process.env.SMTP_USER;
const smtpPass = process.env.SMTP_PASS;

export async function sendMail(subject: string, html: string) {
  if (!smtpHost || !smtpUser || !smtpPass) {
    return { skipped: true };
  }

  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: smtpPort === 465,
    auth: {
      user: smtpUser,
      pass: smtpPass
    }
  });

  await transporter.sendMail({
    from: process.env.MAIL_FROM || "admission@cdp-togo.com",
    to: process.env.MAIL_TO || "admission@cdp-togo.com",
    subject,
    html
  });

  return { skipped: false };
}