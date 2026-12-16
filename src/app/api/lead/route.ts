import { NextResponse } from "next/server";
import { verifyCaptcha } from "../captcha/lib";

// Lead submit proxy: checks the self-hosted number captcha on the server, then forwards the lead to Eazotel (gian-new /api/v1/public/leads).
// Backup (not used): Google reCAPTCHA check in ./recaptcha.ts

const LEAD_API = "https://gn.eazotel.com/api/v1/public/leads";

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ success: false, message: "Invalid request" }, { status: 400 });
  }

  const { captchaToken, captchaAnswer, ...lead } = body;

  if (!verifyCaptcha(captchaToken, captchaAnswer)) {
    return NextResponse.json({
      success: false,
      message: "Incorrect or expired code. Please try the new code.",
    });
  }

  try {
    const res = await fetch(LEAD_API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(lead),
    });
    const data = await res
      .json()
      .catch(() => ({ success: false, message: "Something went wrong. Please try again." }));
    return NextResponse.json(data, { status: res.status });
  } catch (err) {
    console.error("Lead submit error:", err);
    return NextResponse.json(
      { success: false, message: "Something went wrong. Please try again." },
      { status: 502 }
    );
  }
}
