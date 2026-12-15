// server/config/mailer.js
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const raizServer = path.resolve(__dirname, '..');
dotenv.config({ path: path.join(raizServer, '.env') });

const {
  SMTP_HOST,
  SMTP_PORT,
  SMTP_USER,
  SMTP_PASS,
  EMAIL_FROM = 'Cursinho da Psico <comunicacao@cursinhodapsicologia.org>',
} = process.env;

let transporter = null;

if (SMTP_HOST && SMTP_USER && SMTP_PASS) {
  transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT) || 587,
    secure: Number(SMTP_PORT) === 465,
    auth: {
      user: SMTP_USER,
      pass: SMTP_PASS,
    },
  });
}

export async function enviarEmail({ to, subject, text, html }) {
  if (!transporter) {
    console.log('\n📧 [MODO DEV — SMTP não configurado]');
    console.log('De:', EMAIL_FROM);
    console.log('Para:', to);
    console.log('Assunto:', subject);
    console.log('Texto:', text);
    console.log('---------------------------------------\n');
    return { dev: true };
  }

  try {
    const info = await transporter.sendMail({
      from: EMAIL_FROM,
      to,
      subject,
      text,
      html,
    });
    console.log('📧 E-mail enviado:', info.messageId);
    return info;
  } catch (err) {
    console.error('❌ Erro ao enviar e-mail:', err.message);
    throw err;
  }
}