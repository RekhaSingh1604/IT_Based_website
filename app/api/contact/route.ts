import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      name,
      email,
      phone,
      company,
      service,
      budget,
      message,
    } = body;

    // Required fields
    if (!name || !email || !service || !message) {
      return NextResponse.json(
        {
          success: false,
          message: "Please fill all required fields.",
        },
        { status: 400 }
      );
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      return NextResponse.json(
        {
          success: false,
          message: "Please enter a valid email address.",
        },
        { status: 400 }
      );
    }

    // Check API key
    if (!process.env.RESEND_API_KEY) {
      console.error("RESEND_API_KEY is missing.");

      return NextResponse.json(
        {
          success: false,
          message: "RESEND_API_KEY is missing.",
        },
        { status: 500 }
      );
    }

    // Check receiver email
    if (!process.env.CONTACT_EMAIL) {
      console.error("CONTACT_EMAIL is missing.");

      return NextResponse.json(
        {
          success: false,
          message: "CONTACT_EMAIL is missing.",
        },
        { status: 500 }
      );
    }

    const { data, error } = await resend.emails.send({
      from: "Nexora Tech <onboarding@resend.dev>",

      to: [process.env.CONTACT_EMAIL],

      replyTo: email,

      subject: `New Project Inquiry from ${name}`,

      html: `
        <div style="font-family: Arial, sans-serif; max-width: 700px; margin: auto;">

          <h1 style="color: #2563eb;">
            New Project Inquiry
          </h1>

          <hr />

          <h2>Client Information</h2>

          <p>
            <strong>Name:</strong>
            ${name}
          </p>

          <p>
            <strong>Email:</strong>
            ${email}
          </p>

          <p>
            <strong>Phone:</strong>
            ${phone || "Not provided"}
          </p>

          <p>
            <strong>Company:</strong>
            ${company || "Not provided"}
          </p>

          <p>
            <strong>Service:</strong>
            ${service}
          </p>

          <p>
            <strong>Budget:</strong>
            ${budget || "Not provided"}
          </p>

          <h2>Project Details</h2>

          <div
            style="
              padding: 20px;
              background: #f5f5f5;
              border-radius: 10px;
            "
          >
            ${message}
          </div>

        </div>
      `,
    });

    if (error) {
      console.error("RESEND ERROR:", error);

      return NextResponse.json(
        {
          success: false,
          message: "Failed to send email.",
        },
        { status: 500 }
      );
    }

    console.log("EMAIL SENT:", data);

    return NextResponse.json(
      {
        success: true,
        message: "Thanks! Your inquiry has been sent successfully.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("CONTACT API ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to submit the form.",
      },
      { status: 500 }
    );
  }
}