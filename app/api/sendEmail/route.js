// app/api/sendEmail/route.js
import nodemailer from "nodemailer";

export async function POST(request) {
  try {
    const body = await request.json();
    const { firstName, lastName, email, message } = body;

    // Configure nodemailer transporter with env variables
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: {
        user: `${process.env.EMAIL}`,
        pass: `${process.env.PASS}`,
      },
    });

    // Send mail
    await transporter.sendMail({
      from: `Bitorio Contact`,
      to: "marketing@bitoriotech.com", // your receiving email
      subject: "New Contact Form Submission",
      html: `
        <h2>Contact Request</h2>
        <p><strong>Name:</strong> ${firstName} ${lastName}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Message:</strong> ${message}</p>
      `,
    });

    return new Response(
      JSON.stringify({ success: true, message: "Email sent successfully!" }),
      {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }
    );
  } catch (error) {
    console.error("Error sending email:", error);
    return new Response(
      JSON.stringify({ success: false, message: "Email failed to send." }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
}

// Optional: handle other HTTP methods (e.g., GET) gracefully
export async function GET() {
  return new Response(
    JSON.stringify({ message: "GET method not allowed on this route." }),
    {
      status: 405,
      headers: { "Content-Type": "application/json" },
    }
  );
}
