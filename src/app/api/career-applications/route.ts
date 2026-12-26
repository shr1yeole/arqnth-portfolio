import crypto from "crypto";
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[+\d\s().-]{6,40}$/;
const MAX_RESUME_BYTES = 10 * 1024 * 1024; // 10 MB

// Simple in-memory rate limiter per IP/email (max 5 submissions per 10 minutes)
const submissionLog = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;

function isRateLimited(key: string): boolean {
  const now = Date.now();
  const timestamps = (submissionLog.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  if (timestamps.length >= MAX_PER_WINDOW) {
    submissionLog.set(key, timestamps);
    return true;
  }
  timestamps.push(now);
  submissionLog.set(key, timestamps);
  return false;
}

export async function POST(request: Request) {
  try {
    const contentType = request.headers.get("content-type") || "";
    let applicant_name = "";
    let email = "";
    let phone: string | null = null;
    let position: string | null = null;
    let portfolio_url = "";
    let cover_letter: string | null = null;
    let resumeFile: File | null = null;

    if (contentType.includes("multipart/form-data")) {
      const fd = await request.formData();
      applicant_name = String(fd.get("applicant_name") ?? fd.get("fullName") ?? "").trim();
      email = String(fd.get("email") ?? "").trim().toLowerCase();
      portfolio_url = String(fd.get("portfolio_url") ?? fd.get("portfolioUrl") ?? "").trim();
      const rawPhone = String(fd.get("phone") ?? "").trim();
      const rawPosition = String(fd.get("position") ?? "").trim();
      const rawCover = String(fd.get("cover_letter") ?? "").trim();
      phone = rawPhone || null;
      position = rawPosition || null;
      cover_letter = rawCover || null;
      const maybeFile = fd.get("resume");
      if (maybeFile instanceof File && maybeFile.size > 0) {
        resumeFile = maybeFile;
      }
    } else {
      const body = await request.json().catch(() => null);
      if (!body || typeof body !== "object") {
        return NextResponse.json({ error: "Invalid JSON request body." }, { status: 400 });
      }
      const raw = body as Record<string, unknown>;
      applicant_name =
        typeof raw.applicant_name === "string"
          ? raw.applicant_name.trim()
          : typeof raw.fullName === "string"
          ? raw.fullName.trim()
          : "";
      email = typeof raw.email === "string" ? raw.email.trim().toLowerCase() : "";
      portfolio_url =
        typeof raw.portfolio_url === "string"
          ? raw.portfolio_url.trim()
          : typeof raw.portfolioUrl === "string"
          ? raw.portfolioUrl.trim()
          : "";
      phone = typeof raw.phone === "string" && raw.phone.trim() ? raw.phone.trim() : null;
      position =
        typeof raw.position === "string" && raw.position.trim() ? raw.position.trim() : null;
      cover_letter =
        typeof raw.cover_letter === "string" && raw.cover_letter.trim()
          ? raw.cover_letter.trim()
          : null;
    }

    if (!applicant_name || !email || !portfolio_url) {
      return NextResponse.json(
        { error: "Applicant name, email ID, and portfolio link are required." },
        { status: 400 }
      );
    }

    if (applicant_name.length > 200 || email.length > 320 || portfolio_url.length > 2000) {
      return NextResponse.json(
        { error: "One or more fields exceed the maximum allowed length." },
        { status: 400 }
      );
    }

    if (!EMAIL_REGEX.test(email)) {
      return NextResponse.json({ error: "Please provide a valid email address." }, { status: 400 });
    }

    if (!/^https?:\/\//i.test(portfolio_url)) {
      return NextResponse.json(
        { error: "Portfolio link must start with http:// or https://." },
        { status: 400 }
      );
    }

    if (phone && !PHONE_REGEX.test(phone)) {
      return NextResponse.json({ error: "Please provide a valid phone number." }, { status: 400 });
    }

    if (position && position.length > 200) {
      return NextResponse.json({ error: "Position exceeds allowed length." }, { status: 400 });
    }

    if (cover_letter && cover_letter.length > 5000) {
      return NextResponse.json({ error: "Cover letter exceeds allowed length." }, { status: 400 });
    }

    if (resumeFile) {
      if (resumeFile.type !== "application/pdf") {
        return NextResponse.json(
          { error: "Only PDF files are accepted for resumes." },
          { status: 400 }
        );
      }
      if (resumeFile.size > MAX_RESUME_BYTES) {
        return NextResponse.json(
          { error: "Resume PDF must be 10 MB or smaller." },
          { status: 400 }
        );
      }
    }

    const forwardedFor = request.headers.get("x-forwarded-for") || "local";
    const clientIp = forwardedFor.split(",")[0].trim();
    if (isRateLimited(`${clientIp}:${email}`)) {
      return NextResponse.json(
        { error: "Too many submissions in a short period. Please try again later." },
        { status: 429 }
      );
    }

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
    if (!supabaseUrl || !supabaseKey) {
      return NextResponse.json({
        success: true,
        message: "Application logged in development mode.",
      });
    }

    const supabase = await createClient();

    let resume_path: string | null = null;
    if (resumeFile) {
      const safeName = `${Date.now()}-${crypto.randomUUID()}.pdf`;
      const buffer = Buffer.from(await resumeFile.arrayBuffer());
      const { error: uploadError } = await supabase.storage
        .from("career-applications")
        .upload(safeName, buffer, {
          contentType: "application/pdf",
          upsert: false,
        });

      if (uploadError) {
        return NextResponse.json(
          { error: "Failed to store resume file." },
          { status: 500 }
        );
      }
      resume_path = safeName;
    }

    // Never accept `status`, `admin_notes`, or `id` from visitors
    const { error: insertError } = await supabase
      .from("career_applications")
      .insert([
        {
          applicant_name,
          email,
          phone,
          position,
          portfolio_url,
          resume_path,
          cover_letter,
          admin_notes: null,
          status: "new",
        },
      ]);

    if (insertError) {
      console.error("Career application insert error:", insertError);
      return NextResponse.json(
        { error: insertError.message || "Failed to submit application." },
        { status: 400 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Application submitted successfully.",
      },
      { status: 201 }
    );
  } catch (err: unknown) {
    console.error("Career application API error:", err);
    return NextResponse.json(
      { error: "Internal server error occurred." },
      { status: 500 }
    );
  }
}
