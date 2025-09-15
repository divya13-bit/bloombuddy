import nodemailer from "nodemailer";

export async function sendTestEmail() {
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const info = await transporter.sendMail({
      from: `"Plant Care App" <${process.env.EMAIL_USER}>`,
      to: "yourgmail@gmail.com", // send to yourself for testing
      subject: "✅ Nodemailer Test",
      text: "Hello! This is a test email from your app.",
      html: "<b>Hello!</b><p>This is a test email from your app 🌱</p>",
    });

    console.log("✅ Email sent:", info.response);
  } catch (error) {
    console.error("❌ Error sending email:", error);
  }
}