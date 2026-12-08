import { NextResponse } from "next/server";
import { Resend } from "resend";
import { contactFormSchema } from "@/lib/contact-schema";
import { portfolioConfig } from "@/config/portfolio";

function escapeHtml(input: string): string {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { error: "Invalid request payload." },
        { status: 400 }
      );
    }

    const parsed = contactFormSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Validation failed. Please check the form fields.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY?.trim();
    if (!apiKey) {
      return NextResponse.json(
        {
          error: `Email service is not configured on the server yet (missing RESEND_API_KEY). Please email ${portfolioConfig.personal.email} directly.`,
          code: "EMAIL_NOT_CONFIGURED",
        },
        { status: 503 }
      );
    }

    const fromEmail =
      process.env.CONTACT_FROM_EMAIL?.trim() || "onboarding@resend.dev";
    const toEmail =
      process.env.CONTACT_TO_EMAIL?.trim() || portfolioConfig.personal.email;

    const { name, email, subject, message } = parsed.data;
    const resend = new Resend(apiKey);

    const { data, error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject: `[Portfolio Contact] ${subject}`,
      text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`,
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #0f172a; max-width: 600px;">
          <h2 style="margin-bottom: 12px; color: #1e293b;">New Portfolio Inquiry</h2>
          <p><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p><strong>Email:</strong> ${escapeHtml(email)}</p>
          <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
          <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 16px 0;" />
          <p style="white-space: pre-wrap;">${escapeHtml(message)}</p>
        </div>
      `,
    });

    if (error) {
      return NextResponse.json(
        {
          error:
            error.message ||
            "Unable to deliver email through the mail provider. Please try again later.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        id: data?.id ?? null,
        message: "Your message has been delivered successfully.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "An unexpected server error occurred while sending your message." },
      { status: 500 }
    );
  }
}
