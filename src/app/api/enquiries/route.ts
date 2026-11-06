import { NextResponse } from "next/server";
import { recordEnquiry } from "@/lib/supabase/db";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, subject, message, enquiry_type } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required fields." },
        { status: 400 }
      );
    }

    const result = await recordEnquiry({
      name,
      email,
      subject: subject || "Architectural Commission Inquiry",
      message,
      enquiry_type: enquiry_type || "Commission",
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
  } catch (error: any) {
    console.error("API enquiry error:", error);
    return NextResponse.json(
      { error: "Internal server error occurred." },
      { status: 500 }
    );
  }
}

