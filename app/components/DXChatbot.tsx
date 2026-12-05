"use client";

import { FormEvent, useEffect, useRef, useState } from "react";

type ChatMessage = { role: "user" | "assistant"; content: string };

const quickPrompts = [
  "What services do you offer?",
  "I need a new website",
  "Tell me about AI automation"
];

export default function DXChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [showWelcome, setShowWelcome] = useState(false);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content: "Hi! I’m the DX AI Assistant. I can help you explore our digital services, understand how we work, and find the right next step for your business."
    }
  ]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, isLoading, isOpen]);

  useEffect(() => {
    const timer = window.setTimeout(() => setShowWelcome(true), 2200);
    return () => window.clearTimeout(timer);
  }, []);

  async function sendMessage(value: string) {
    const trimmed = value.trim();
    if (!trimmed || isLoading) return;

    const nextMessages: ChatMessage[] = [...messages, { role: "user", content: trimmed }];
    setMessages(nextMessages);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages.slice(-12) })
      });
      const data = await response.json();

      if (!response.ok || typeof data.reply !== "string") {
        throw new Error(data.error || "The assistant is temporarily unavailable.");
      }

      setMessages((current) => [...current, { role: "assistant", content: data.reply }]);
    } catch {
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content: "The DX AI Assistant is being connected. In the meantime, please use the Contact Us form and our team will help with your project."
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void sendMessage(input);
  }

  return (
    <div className="dx-chatbot">
      {!isOpen && showWelcome && (
        <div className="dx-chat-welcome" role="region" aria-label="Quick help from DX">
          <div className="dx-chat-welcome-bubble"><span className="dx-chat-wave">👋</span><span><strong>Hi! How can we help?</strong><small>Ask us about growing your business.</small></span><button type="button" onClick={() => setShowWelcome(false)} aria-label="Dismiss welcome">×</button></div>
          <div className="dx-chat-welcome-actions">
            <button type="button" onClick={() => { setIsOpen(true); void sendMessage("What services do you offer?"); }}>I have a question</button>
            <button type="button" onClick={() => { setIsOpen(true); void sendMessage("Tell me more about Digitonix Experts"); }}>Tell me more</button>
          </div>
        </div>
      )}
      {isOpen && (
        <section className="dx-chat-panel" role="dialog" aria-label="DX AI Assistant">
          <header className="dx-chat-header">
            <div className="dx-chat-brand">
              <span className="dx-chat-avatar"><svg className="dx-robot-mark" viewBox="0 0 100 100" role="img" aria-label="DX AI robot">
  <defs>
    <linearGradient id="dxBotShell" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff"/><stop offset=".55" stopColor="#b9d8f7"/><stop offset="1" stopColor="#5d91c8"/></linearGradient>
    <linearGradient id="dxBotFace" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#102e55"/><stop offset="1" stopColor="#06162d"/></linearGradient>
    <linearGradient id="dxBotBlue" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#6de5ff"/><stop offset="1" stopColor="#0879ed"/></linearGradient>
  </defs>
  <ellipse cx="50" cy="91" rx="27" ry="5" fill="#062d59" opacity=".22"/>
  <path d="M49 17V8" stroke="#b9eaff" strokeWidth="4" strokeLinecap="round"/><circle cx="50" cy="7" r="5" fill="#63e6ff" stroke="#fff" strokeWidth="1.5"/>
  <rect x="8" y="31" width="12" height="28" rx="6" fill="#167fd0"/><rect x="80" y="31" width="12" height="28" rx="6" fill="#167fd0"/>
  <rect x="17" y="19" width="66" height="57" rx="21" fill="url(#dxBotShell)" stroke="#f4fbff" strokeWidth="2"/>
  <rect x="23" y="26" width="54" height="42" rx="15" fill="url(#dxBotFace)" stroke="#5da9e8" strokeWidth="1.5"/>
  <path d="M35 44q5-6 10 0" stroke="#55dfff" strokeWidth="2.5" fill="none" strokeLinecap="round"/><path d="M55 44q5-6 10 0" stroke="#55dfff" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
  <ellipse cx="40" cy="49" rx="4" ry="6" fill="url(#dxBotBlue)"/><ellipse cx="60" cy="49" rx="4" ry="6" fill="url(#dxBotBlue)"/>
  <path d="M43 58q7 7 14 0" stroke="#60e7ff" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
  <path d="M35 76v6q0 5 5 5h20q5 0 5-5v-6" fill="url(#dxBotShell)" stroke="#a9d8fa" strokeWidth="1.5"/>
  <circle cx="50" cy="82" r="4" fill="#168cf0" stroke="#d9f7ff" strokeWidth="1.5"/>
  <path d="M20 37h-4M84 37h-4" stroke="#a8edff" strokeWidth="2" strokeLinecap="round"/>
</svg></span>
              <div><strong>DX AI Assistant</strong><small>Online now · Here to help</small></div>
            </div>
            <button className="dx-chat-close" type="button" onClick={() => setIsOpen(false)} aria-label="Close chat">×</button>
          </header>
          <div className="dx-chat-messages" aria-live="polite">
            {messages.map((message, index) => (
              <div className={`dx-chat-message ${message.role}`} key={index}>{message.content}</div>
            ))}
            {isLoading && <div className="dx-chat-typing">DX is thinking…</div>}
            <div ref={messagesEndRef} />
          </div>
          {messages.length === 1 && (
            <div className="dx-chat-quick">
              {quickPrompts.map((prompt) => <button key={prompt} type="button" onClick={() => void sendMessage(prompt)}>{prompt}</button>)}
            </div>
          )}
          <form className="dx-chat-form" onSubmit={handleSubmit}>
            <input value={input} onChange={(event) => setInput(event.target.value)} placeholder="Ask us anything…" aria-label="Message the DX AI Assistant" maxLength={1200} />
            <button type="submit" disabled={!input.trim() || isLoading} aria-label="Send message">↑</button>
          </form>
          <div className="dx-chat-note">For project inquiries, you can also use our <a href="#contact" onClick={() => setIsOpen(false)}>contact form</a>.</div>
        </section>
      )}
      <button className="dx-chat-launcher" type="button" onClick={() => { setIsOpen((open) => !open); setShowWelcome(false); }} aria-expanded={isOpen} aria-label={isOpen ? "Close DX AI Assistant" : "Open DX AI Assistant"}>
        <span className="dx-chat-launcher-icon"><svg className="dx-robot-mark" viewBox="0 0 100 100" role="img" aria-label="DX AI robot">
  <defs>
    <linearGradient id="dxBotShell" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff"/><stop offset=".55" stopColor="#b9d8f7"/><stop offset="1" stopColor="#5d91c8"/></linearGradient>
    <linearGradient id="dxBotFace" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#102e55"/><stop offset="1" stopColor="#06162d"/></linearGradient>
    <linearGradient id="dxBotBlue" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#6de5ff"/><stop offset="1" stopColor="#0879ed"/></linearGradient>
  </defs>
  <ellipse cx="50" cy="91" rx="27" ry="5" fill="#062d59" opacity=".22"/>
  <path d="M49 17V8" stroke="#b9eaff" strokeWidth="4" strokeLinecap="round"/><circle cx="50" cy="7" r="5" fill="#63e6ff" stroke="#fff" strokeWidth="1.5"/>
  <rect x="8" y="31" width="12" height="28" rx="6" fill="#167fd0"/><rect x="80" y="31" width="12" height="28" rx="6" fill="#167fd0"/>
  <rect x="17" y="19" width="66" height="57" rx="21" fill="url(#dxBotShell)" stroke="#f4fbff" strokeWidth="2"/>
  <rect x="23" y="26" width="54" height="42" rx="15" fill="url(#dxBotFace)" stroke="#5da9e8" strokeWidth="1.5"/>
  <path d="M35 44q5-6 10 0" stroke="#55dfff" strokeWidth="2.5" fill="none" strokeLinecap="round"/><path d="M55 44q5-6 10 0" stroke="#55dfff" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
  <ellipse cx="40" cy="49" rx="4" ry="6" fill="url(#dxBotBlue)"/><ellipse cx="60" cy="49" rx="4" ry="6" fill="url(#dxBotBlue)"/>
  <path d="M43 58q7 7 14 0" stroke="#60e7ff" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
  <path d="M35 76v6q0 5 5 5h20q5 0 5-5v-6" fill="url(#dxBotShell)" stroke="#a9d8fa" strokeWidth="1.5"/>
  <circle cx="50" cy="82" r="4" fill="#168cf0" stroke="#d9f7ff" strokeWidth="1.5"/>
  <path d="M20 37h-4M84 37h-4" stroke="#a8edff" strokeWidth="2" strokeLinecap="round"/>
</svg></span>
      </button>
    </div>
  );
}
