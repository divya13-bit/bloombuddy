import { sendTestEmail } from "@/lib/testEmail";

export async function GET() {
  try {
    await sendTestEmail();
    return new Response(JSON.stringify({ message: "Email sent successfully" }), {
      status: 200,
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: "Failed to send email" }), {
      status: 500,
    });
  }
}