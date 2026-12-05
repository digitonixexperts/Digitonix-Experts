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
              <span className="dx-chat-avatar">DX</span>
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
        <span className="dx-chat-launcher-icon">✦</span>
      </button>
    </div>
  );
}
