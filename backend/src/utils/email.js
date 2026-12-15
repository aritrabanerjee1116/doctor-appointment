const nodemailer = require('nodemailer');

let transporter = null;

function getTransporter() {
  if (transporter) return transporter;

  const port = Number(process.env.EMAIL_PORT) || 587;
  transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST || 'smtp.gmail.com',
    port,
    secure: port === 465,
    family: 4,
    connectionTimeout: 5000,
    greetingTimeout: 5000,
    socketTimeout: 8000,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  return transporter;
}

async function sendVerificationEmail({ to, name, verificationUrl }) {
  const mailTransporter = getTransporter();

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 560px; margin: 0 auto; padding: 24px; border: 1px solid #e2e8f0; border-radius: 12px;">
      <h2 style="color: #0f766e; margin-top: 0;">Verify your email address</h2>
      <p style="color: #334155; line-height: 1.6;">Hi ${name},</p>
      <p style="color: #334155; line-height: 1.6;">
        Thank you for registering with <strong>MediBook Clinic</strong>. Please verify your email address to activate your account and book appointments.
      </p>
      <div style="margin: 28px 0;">
        <a href="${verificationUrl}" style="background-color: #0f766e; color: #ffffff; text-decoration: none; padding: 12px 24px; border-radius: 8px; font-weight: 600; display: inline-block;">
          Verify Email
        </a>
      </div>
      <p style="color: #64748b; font-size: 13px; line-height: 1.5;">
        Or copy and paste this link into your browser:<br />
        <a href="${verificationUrl}" style="color: #0f766e; word-break: break-all;">${verificationUrl}</a>
      </p>
      <p style="color: #94a3b8; font-size: 12px; margin-bottom: 0;">This link expires in 24 hours.</p>
    </div>
  `;

  await mailTransporter.sendMail({
    from: `"MediBook Clinic" <${process.env.EMAIL_FROM || process.env.EMAIL_USER}>`,
    to,
    subject: 'Verify your MediBook Clinic account',
    html,
  });
}

module.exports = { sendVerificationEmail };
