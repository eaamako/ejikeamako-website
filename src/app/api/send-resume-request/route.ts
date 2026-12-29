import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

const field = (value: unknown, max: number) => (typeof value === "string" && value.length <= max ? value.trim() : "");

const reply = (message: string, status: number) => NextResponse.json({ message }, { status });

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = Object(await req.json());
  } catch {
    return reply("Invalid request", 400);
  }

  // Spam trap: people never see this field
  if (body.honey) return reply("Spam detected", 400);

  const email = field(body.email, 200);
  const subject = field(body.subject, 200).replace(/[\r\n]+/g, " ");
  const message = field(body.message, 5000);
  if (!/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email) || !subject || !message) {
    return reply("Missing or invalid fields", 400);
  }

  try {
    // Created per request so a missing key cannot break the build
    const resend = new Resend(process.env.RESEND_API_KEY);
    const { error } = await resend.emails.send({
      from: "Resume Request <onboarding@resend.dev>", // Change after verifying a domain in Resend
      replyTo: email,
      to: "alex.amako@outlook.com",
      subject,
      html: `
        <h3>New message from ejikeamako.com</h3>
        <p><strong>From:</strong> ${escapeHtml(email)}</p>
        <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
        <p><strong>Message:</strong></p>
        <p>${escapeHtml(message).replace(/\n/g, "<br>")}</p>
      `,
    });
    if (error) throw error;
    return reply("Email sent successfully", 200);
  } catch (error) {
    console.error("Email error:", error);
    return reply("Failed to send email", 500);
  }
}
