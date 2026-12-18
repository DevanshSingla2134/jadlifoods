import { NextRequest, NextResponse } from "next/server";

interface EnquiryPayload {
  fullName?: string;
  email?: string;
  phone?: string;
  country?: string;
  companyName?: string;
  productInterest?: string;
  message?: string;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as EnquiryPayload;

    const fullName = (body.fullName ?? "").trim();
    const email = (body.email ?? "").trim();
    const phone = (body.phone ?? "").trim();
    const country = (body.country ?? "").trim();
    const companyName = (body.companyName ?? "").trim();
    const productInterest = (body.productInterest ?? "").trim();
    const message = (body.message ?? "").trim();

    if (!fullName || fullName.length < 2) {
      return NextResponse.json(
        { error: "Please enter your full name." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid business email address." },
        { status: 400 }
      );
    }

    if (!phone || phone.length < 6) {
      return NextResponse.json(
        { error: "Please enter a valid contact phone number." },
        { status: 400 }
      );
    }

    if (!country) {
      return NextResponse.json(
        { error: "Please specify your country." },
        { status: 400 }
      );
    }

    if (!message || message.length < 5) {
      return NextResponse.json(
        { error: "Please include a brief message about your requirement." },
        { status: 400 }
      );
    }

    const referenceId = `JF-${new Date().getFullYear()}-${Math.floor(
      100000 + Math.random() * 900000
    )}`;

    // Structured server-side audit record (ready for SMTP / CRM webhook binding)
    console.info("[Jadli Foods Enquiry Received]", {
      referenceId,
      fullName,
      email,
      phone,
      country,
      companyName: companyName || "Not specified",
      productInterest: productInterest || "General Enquiry",
      receivedAt: new Date().toISOString(),
    });

    return NextResponse.json(
      {
        success: true,
        referenceId,
        message:
          "Thank you for contacting Jadli Foods (India) Pvt. Ltd. Our export and commercial desk will respond shortly.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Unable to process your enquiry at the moment. Please try again." },
      { status: 500 }
    );
  }
}
