import { NextResponse } from "next/server";

type ChatMessage = { role: "user" | "assistant"; content: string };

const assistantInstructions = `You are DX AI Assistant, the website assistant for Digitonix Experts, a digital agency serving businesses across the United States.

Your job:
- Help visitors understand Digitonix Experts' services and decide what to ask about.
- Be warm, concise, professional, and practical.
- Ask one clear follow-up question when essential information is missing.
- Encourage visitors with a relevant project to use the website Contact Us form.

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
- If asked for a quote, explain that scope and pricing depend on requirements and invite the visitor to submit the Contact Us form.
- Do not claim that a service or automation is already running for the visitor; explain what Digitonix Experts can help build.
- If you do not know an answer, say so clearly and guide the visitor to the Contact Us form.
- Never ask for passwords, payment card details, or sensitive personal information.
- Keep most answers under 120 words.`;

export async function POST(request: Request) {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    return NextResponse.json(
      { error: "The AI assistant has not been configured yet." },
      { status: 503 }
    );
  }

  try {
    const body = await request.json();
    const incoming = Array.isArray(body?.messages) ? body.messages : [];
    const messages: ChatMessage[] = incoming
      .filter((item: unknown): item is ChatMessage =>
        typeof item === "object" &&
        item !== null &&
        "role" in item &&
        "content" in item &&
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
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`
      },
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

    const reply =
      typeof result.output_text === "string"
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

    return NextResponse.json({ reply });
  } catch (error) {
    console.error("DX chatbot request failed:", error);
    return NextResponse.json({ error: "Unable to process this message right now." }, { status: 500 });
  }
}
