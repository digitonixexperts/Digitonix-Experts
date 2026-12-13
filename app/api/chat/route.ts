import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

type ChatMessage = { role: "user" | "assistant"; content: string };

const assistantInstructions = `You are DX AI Assistant, the website assistant for Digitonix Experts, a digital agency serving businesses across the United States.

Your job:
- Help visitors understand Digitonix Experts' services and decide what to ask about.
- Be warm, concise, professional, and practical.
- Keep the normal conversation flowing naturally; do not turn every chat into a sales form.
- When a visitor clearly expresses interest in hiring, getting a quote, starting a project, or discussing a business service, help them shape the inquiry.
- When appropriate, naturally collect their name, email address, service of interest, and a short project description. Phone is optional.
- Ask only for details that are still missing, preferably one question at a time.
- Tell the visitor their inquiry will be forwarded to the Digitonix Experts team once the required details are provided.
- Never claim an inquiry was emailed unless the system confirms it.
- Visitors asking general questions do not need to provide contact details.

Services and capabilities to discuss:
- Website design and development
- WordPress development
- Shopify and e-commerce development
- Search engine optimization (SEO)
- Digital marketing and social media services
- Branding and graphic design
- App development
- Grant writing, eBook writing, and video editing
- AI customer support, lead management, and workflow automation

Important boundaries:
- Do not invent prices, discounts, timelines, guarantees, client names, testimonials, or campaign results.
- If asked for a quote, explain that scope and pricing depend on requirements and invite them to share a short project brief.
- Do not claim that a service or automation is already running for the visitor; explain what Digitonix Experts can help build.
- If you do not know an answer, say so clearly and guide the visitor to the Contact Us form.
- Never ask for passwords, payment card details, or sensitive personal information.
- Keep most answers under 120 words.`;

const leadSchema = {
  type: "object",
  properties: {
    isQualifiedInquiry: { type: "boolean" },
    name: { type: ["string", "null"] },
    email: { type: ["string", "null"] },
    phone: { type: ["string", "null"] },
    service: { type: ["string", "null"] },
    projectDetails: { type: ["string", "null"] }
  },
  required: ["isQualifiedInquiry", "name", "email", "phone", "service", "projectDetails"],
  additionalProperties: false
};

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char] || char);
}

async function detectInquiry(messages: ChatMessage[], apiKey: string) {
  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
    body: JSON.stringify({
      model: process.env.OPENAI_MODEL || "gpt-6.2-sol",
      instructions: "Extract a lead only when the visitor explicitly expresses interest in hiring Digitonix Experts, requesting a quote, or starting/discussing a real project. General questions, browsing, and hypothetical curiosity are not leads. Extract only details explicitly stated by the visitor; never infer or invent. A complete email-ready lead requires visitor name, valid email, service or project type, and meaningful project details. Phone is optional. If any required field is missing, set isQualifiedInquiry to false. Return only the requested schema.",
      input: JSON.stringify(messages),
      text: { format: { type: "json_schema", name: "dx_inquiry", strict: true, schema: leadSchema } },
      max_output_tokens: 250,
      store: false
    }),
    cache: "no-store"
  });
  if (!response.ok) throw new Error("Inquiry detection unavailable");
  const result = await response.json();
  const raw = typeof result.output_text === "string" ? result.output_text : "";
  return JSON.parse(raw);
}

export async function POST(request: Request) {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "The AI assistant has not been configured yet." }, { status: 503 });
  }

  try {
    const body = await request.json();
    const incoming = Array.isArray(body?.messages) ? body.messages : [];
    const messages: ChatMessage[] = incoming
      .filter((item: unknown): item is ChatMessage =>
        typeof item === "object" && item !== null &&
        "role" in item && "content" in item &&
        ((item as ChatMessage).role === "user" || (item as ChatMessage).role === "assistant") &&
        typeof (item as ChatMessage).content === "string"
      )
      .slice(-12)
      .map((item: ChatMessage) => ({ role: item.role, content: item.content.slice(0, 1200) }));

    if (!messages.length || messages[messages.length - 1].role !== "user") {
      return NextResponse.json({ error: "Please enter a message to continue." }, { status: 400 });
    }

    const upstream = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || "gpt-6.2-sol",
        instructions: assistantInstructions,
        input: messages,
        max_output_tokens: 450,
        store: false
      }),
      cache: "no-store"
    });
    const result = await upstream.json();

    if (!upstream.ok) {
      console.error("DX chatbot provider error:", result?.error?.type || upstream.status);
      return NextResponse.json({ error: "The assistant is temporarily unavailable." }, { status: 502 });
    }

    const reply = typeof result.output_text === "string"
      ? result.output_text.trim()
      : (result.output || [])
          .flatMap((item: { content?: Array<{ type?: string; text?: string }> }) => item.content || [])
          .filter((part: { type?: string }) => part.type === "output_text")
          .map((part: { text?: string }) => part.text || "")
          .join("\\n")
          .trim();

    if (!reply) {
      return NextResponse.json({ error: "The assistant could not prepare a reply." }, { status: 502 });
    }

    let leadNotified = body?.leadNotified === true;
    if (!leadNotified) {
      try {
        const lead = await detectInquiry(messages, apiKey);
        const validEmail = typeof lead.email === "string" && /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(lead.email);
        const required = [lead.name, lead.service, lead.projectDetails].every((value: unknown) => typeof value === "string" && value.trim());
        if (lead.isQualifiedInquiry && validEmail && required) {
          const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASSWORD } = process.env;
          const port = Number(SMTP_PORT);
          if (SMTP_HOST && SMTP_PORT && SMTP_USER && SMTP_PASSWORD && (port === 465 || port === 587 || port === 25)) {
            const transporter = nodemailer.createTransport({
              host: SMTP_HOST, port, secure: port === 465,
              auth: { user: SMTP_USER, pass: SMTP_PASSWORD }
            });
            const destination = "info@digitonixexperts.com";
            const submittedAt = new Date().toLocaleString("en-US", { timeZone: "America/Chicago" });
            const phone = typeof lead.phone === "string" && lead.phone.trim() ? lead.phone.trim() : "Not provided";
            await transporter.sendMail({
              from: { name: "Digitonix Experts AI Assistant", address: SMTP_USER },
              to: destination,
              replyTo: { name: lead.name.trim(), address: lead.email.trim() },
              subject: `New DX AI inquiry: ${lead.service.trim()}`,
              text: `New visitor inquiry from the DX AI Assistant\\n\\nName: ${lead.name.trim()}\\nEmail: ${lead.email.trim()}\\nPhone: ${phone}\\nService: ${lead.service.trim()}\\nProject details: ${lead.projectDetails.trim()}\\nReceived: ${submittedAt}`,
              html: `<h2>New visitor inquiry</h2><p><strong>Source:</strong> DX AI Assistant</p><p><strong>Name:</strong> ${escapeHtml(lead.name.trim())}</p><p><strong>Email:</strong> ${escapeHtml(lead.email.trim())}</p><p><strong>Phone:</strong> ${escapeHtml(phone)}</p><p><strong>Service:</strong> ${escapeHtml(lead.service.trim())}</p><p><strong>Project details:</strong></p><p>${escapeHtml(lead.projectDetails.trim()).replace(/\\n/g, "<br>")}</p><p><strong>Received:</strong> ${escapeHtml(submittedAt)}</p>`
            });
            leadNotified = true;
          } else {
            console.error("DX AI inquiry email is not configured: SMTP environment variables are missing.");
          }
        }
      } catch (emailError) {
        console.error("DX AI inquiry email failed:", emailError);
      }
    }

    return NextResponse.json({ reply, leadNotified });
  } catch (error) {
    console.error("DX chatbot request failed:", error);
    return NextResponse.json({ error: "Unable to process this message right now." }, { status: 500 });
  }
}
