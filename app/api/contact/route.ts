import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    // TODO: Wire this up to your email/CRM provider of choice, e.g.:
    // - Resend (https://resend.com)
    // - SendGrid
    // - A CRM webhook (HubSpot, Salesforce)
    //
    // Example with Resend:
    // await resend.emails.send({
    //   from: "website@arthaseptaglobalgrup.com",
    //   to: "pt.arthaseptaglobalgrup2026@gmail.com",
    //   subject: `New inquiry from ${name}`,
    //   text: message,
    // });

    console.log("Contact form submission:", body);

    return NextResponse.json({ success: true }, { status: 200 });
  } catch {
    return NextResponse.json(
      { error: "Unable to process request." },
      { status: 500 }
    );
  }
}
