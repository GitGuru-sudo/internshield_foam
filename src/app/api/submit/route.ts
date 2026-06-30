import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { validateEmail, validateMessage } from "@/lib/validators";
import { sendThankYouEmail } from "@/lib/email";
import Submission from "@/models/Submission";
import User from "@/models/User";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { email, message } = body;

    // Validate required fields
    if (!email || !validateEmail(email)) {
      return NextResponse.json(
        { success: false, error: "Valid email is required" },
        { status: 400 }
      );
    }
    if (!message || !validateMessage(message)) {
      return NextResponse.json(
        { success: false, error: "Message must be at least 20 characters" },
        { status: 400 }
      );
    }

    await connectDB();

    // Save submission
    const submission = await Submission.create({
      email: email.trim().toLowerCase(),
      message: message.trim(),
      platform: body.platform || "",
      has_whatsapp_link: body.has_whatsapp_link || "",
      has_payment_ask: body.has_payment_ask || "",
      company_name: body.company_name || "",
      promises: body.promises || [],
      status: "pending",
    });

    // Upsert user
    await User.findOneAndUpdate(
      { email: email.trim().toLowerCase() },
      {
        $inc: { submissions_count: 1 },
        $setOnInsert: { coins: 0, verified_count: 0, createdAt: new Date() },
      },
      { upsert: true }
    );

    // Send email (fire & forget — don't block response)
    sendThankYouEmail(email.trim().toLowerCase()).catch((err) =>
      console.error("Email send failed:", err)
    );

    return NextResponse.json({
      success: true,
      submissionId: submission._id,
    });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Internal server error";
    console.error("Submit error:", err);
    return NextResponse.json(
      { success: false, error: msg },
      { status: 500 }
    );
  }
}
