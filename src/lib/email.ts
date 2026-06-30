import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
  connectionTimeout: 10000,
  greetingTimeout: 10000,
  socketTimeout: 15000,
});

export async function sendThankYouEmail(to: string) {
  try {
    const info = await transporter.sendMail({
      from: `"InternShield" <${process.env.GMAIL_USER}>`,
      to,
      subject: "You're helping fight internship scams 🛡️",
      html: `<p>Thanks for your submission to InternShield. When our team verifies your report, you'll earn reward coins.</p><p>Stay safe,<br/>InternShield Team</p>`,
    });
    console.log(`[EMAIL] Sent to ${to} — messageId: ${info.messageId}`);
    return info;
  } catch (err) {
    console.error(`[EMAIL] Failed to send to ${to}:`, err);
    throw err;
  }
}
