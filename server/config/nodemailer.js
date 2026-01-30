import nodemailer from "nodemailer";

let transporter = null;
let initialized = false;

const initTransporter = () => {
  if (initialized) return;
  initialized = true;

  const SMTP_USER = process.env.SMTP_USER;
  const SMTP_PASS = process.env.SMTP_PASS;

  if (!SMTP_USER || !SMTP_PASS) {
    console.warn("⚠️ SMTP_USER or SMTP_PASS missing in env — emails will be skipped");
    return;
  }

  transporter = nodemailer.createTransport({
    host: "smtp-relay.brevo.com",
    port: 587,
    secure: false,
    auth: {
      user: SMTP_USER,
      pass: SMTP_PASS,
    },
  });

  // test connection
  transporter.verify()
    .then(() => console.log("✅ SMTP transporter ready"))
    .catch(err => console.error("❌ SMTP error", err));
};

export const sendMail = async (mailOptions) => {
  initTransporter();
  if (transporter && typeof transporter.sendMail === 'function') {
    try {
      const info = await transporter.sendMail(mailOptions);
      console.log('✅ Email sent successfully to', mailOptions.to);
      return info;
    } catch (err) {
      console.error('❌ Failed to send email:', err.message);
      throw err; 
    }
  }
  console.warn('SMTP not configured — skipping email send to', mailOptions?.to || 'no-recipient');
  throw new Error('SMTP not configured');
};

export default transporter;
