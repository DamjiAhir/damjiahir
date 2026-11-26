import { after } from "next/server";
import { Resend } from "resend";
import { connectToDatabase } from "@/lib/dbconnection";
import { messageModel } from "@/models/contact";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req) {
  try {
    const body = await req.json();
    const firstname = body.firstname?.trim() || "";
    const lastname = body.lastname?.trim() || "";
    const email = body.email?.trim() || "";
    const phonenumber = body.phonenumber?.trim() || "";
    const message = body.message?.trim() || "";

    if (!firstname || !lastname || !email || !message) {
      return Response.json(
        { message: "Please fill in all required fields." },
        { status: 400 }
      );
    }

    // Send email immediately without waiting on MongoDB cold-start/connection
    const { error: emailError } = await resend.emails.send({
      from: "Acme <onboarding@resend.dev>", // Tip: Update this to your verified domain later!
      to: process.env.MY_EMAIL,
      replyTo: email,
      subject: `New Message from ${firstname} ${lastname}`,
      text: [
        `Name: ${firstname} ${lastname}`,
        `Email: ${email}`,
        `Phone Number: ${phonenumber || "Not provided"}`,
        `Message: ${message}`,
      ].join("\n"),
    });

    if (emailError) {
      console.error("Resend Email Error:", emailError);
      return Response.json(
        { message: "Unable to send your message right now. Please try again." },
        { status: 502 }
      );
    }

    // Persist the inquiry in MongoDB after the response is returned to the visitor
    after(async () => {
      try {
        await connectToDatabase();
        await messageModel.create({
          firstname,
          lastname,
          email,
          phonenumber,
          message,
        });
      } catch (dbError) {
        console.error("Background DB Save Error:", dbError);
      }
    });

    return Response.json(
      { message: "Message sent successfully!" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Contact Form Error:", error);
    return Response.json(
      { message: "Unable to send your message right now. Please try again." },
      { status: 500 }
    );
  }
}