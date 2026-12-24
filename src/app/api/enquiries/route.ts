import { NextResponse } from "next/server";
import { recordEnquiry } from "@/lib/supabase/db";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { error: "Invalid JSON request body." },
        { status: 400 }
      );
    }

    // Explicitly whitelist only public-submittable fields (never accept `status`, `id`, etc.)
    const raw = body as Record<string, unknown>;
    const name = typeof raw.name === "string" ? raw.name.trim() : "";
    const email = typeof raw.email === "string" ? raw.email.trim() : "";
    const subject =
      typeof raw.subject === "string" && raw.subject.trim()
        ? raw.subject.trim()
        : "Architectural Commission Inquiry";
    const message = typeof raw.message === "string" ? raw.message.trim() : "";
    const enquiry_type =
      typeof raw.enquiry_type === "string" && raw.enquiry_type.trim()
        ? raw.enquiry_type.trim()
        : "Commission";
    const phone =
      typeof raw.phone === "string" && raw.phone.trim() ? raw.phone.trim() : undefined;
    const portfolio_url =
      typeof raw.portfolio_url === "string" && raw.portfolio_url.trim()
        ? raw.portfolio_url.trim()
        : undefined;

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required fields." },
        { status: 400 }
      );
    }

    if (name.length > 200 || subject.length > 300 || message.length > 5000 || enquiry_type.length > 100) {
      return NextResponse.json(
        { error: "One or more fields exceed the allowed length." },
        { status: 400 }
      );
    }

    if (email.length > 320 || !EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    if (phone && phone.length > 40) {
      return NextResponse.json(
        { error: "Phone number exceeds the allowed length." },
        { status: 400 }
      );
    }

    if (portfolio_url && !/^https?:\/\//i.test(portfolio_url)) {
      return NextResponse.json(
        { error: "Portfolio URL must start with http:// or https://." },
        { status: 400 }
      );
    }

    const result = await recordEnquiry({
      name,
      email,
      phone,
      portfolio_url,
      subject,
      message,
      enquiry_type,
    });

    if (!result.success) {
      return NextResponse.json(
        { error: result.error || "Failed to record inquiry." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Your inquiry has been logged in the studio archive.",
    });
  } catch (error: unknown) {
    console.error("API enquiry error:", error);
    return NextResponse.json(
      { error: "Internal server error occurred." },
      { status: 500 }
    );
  }
}
