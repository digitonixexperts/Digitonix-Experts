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
  const [leadNotified, setLeadNotified] = useState(false);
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
    // Track the sticky navigation's real viewport bottom. It changes when the
    // announcement bar scrolls away, so a fixed pixel offset is not reliable.
    const syncChatTop = () => {
      const header = document.querySelector<HTMLElement>(".site-header");
      if (!header) return;
      const headerBottom = Math.max(0, header.getBoundingClientRect().bottom);
      document.documentElement.style.setProperty("--dx-chat-top", `${Math.ceil(headerBottom + 12)}px`);
    };
    syncChatTop();
    window.addEventListener("scroll", syncChatTop, { passive: true });
    window.addEventListener("resize", syncChatTop);
    const observer = new ResizeObserver(syncChatTop);
    const header = document.querySelector<HTMLElement>(".site-header");
    if (header) observer.observe(header);
    return () => {
      window.removeEventListener("scroll", syncChatTop);
      window.removeEventListener("resize", syncChatTop);
      observer.disconnect();
    };
  }, []);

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
        body: JSON.stringify({ messages: nextMessages.slice(-12), leadNotified })
      });
      const data = await response.json();

      if (!response.ok || typeof data.reply !== "string") {
        throw new Error(data.error || "The assistant is temporarily unavailable.");
      }

      setMessages((current) => [...current, { role: "assistant", content: data.reply }]);
      if (data.leadNotified === true) setLeadNotified(true);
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
              <span className="dx-chat-avatar"><svg className="dx-robot-mark" viewBox="0 0 100 100" role="img" aria-label="Animated blue AI robot">
  <defs>
    <linearGradient id="dxBotArmor" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff"/><stop offset=".42" stopColor="#b9e9ff"/><stop offset="1" stopColor="#3189dc"/></linearGradient>
    <linearGradient id="dxBotGlass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#173d69"/><stop offset="1" stopColor="#06152b"/></linearGradient>
    <linearGradient id="dxBotGlow" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#9effff"/><stop offset="1" stopColor="#12a4ff"/></linearGradient>
    <linearGradient id="dxBotBody" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e8f8ff"/><stop offset="1" stopColor="#438bd0"/></linearGradient>
  </defs>
  <ellipse cx="50" cy="92" rx="27" ry="4.5" fill="#001d43" opacity=".35"/>
  <g className="dx-robot-antenna"><path d="M50 18V9" stroke="#d9f8ff" strokeWidth="4" strokeLinecap="round"/><circle cx="50" cy="7" r="6" fill="url(#dxBotGlow)" stroke="#fff" strokeWidth="2"/><circle cx="48" cy="5" r="1.8" fill="#fff" opacity=".9"/></g>
  <path d="M19 43L9 38Q4 37 5 44L8 60Q10 67 18 62L23 57M81 43L91 38Q96 37 95 44L92 60Q90 67 82 62L77 57" fill="url(#dxBotArmor)" stroke="#d8f5ff" strokeWidth="2"/>
  <path d="M26 70Q18 75 20 87Q21 92 28 91L39 87H61L72 91Q79 92 80 87Q82 75 74 70" fill="url(#dxBotBody)" stroke="#e8f9ff" strokeWidth="2"/>
  <rect x="38" y="73" width="24" height="15" rx="7" fill="#0b4c88" stroke="#bceeff" strokeWidth="2"/>
  <circle cx="50" cy="80.5" r="4" fill="url(#dxBotGlow)"/>
  <rect x="15" y="20" width="70" height="56" rx="22" fill="url(#dxBotArmor)" stroke="#f5fdff" strokeWidth="2.5"/>
  <path d="M22 36Q25 24 39 23H63Q77 24 80 36" fill="none" stroke="#fff" strokeWidth="3" opacity=".7"/>
  <rect x="22" y="29" width="56" height="39" rx="15" fill="url(#dxBotGlass)" stroke="#6fcaff" strokeWidth="1.8"/>
  <path d="M29 35Q50 27 71 35" stroke="#fff" strokeWidth="1.4" opacity=".2" fill="none"/>
  <g className="dx-robot-eyes"><ellipse cx="39" cy="47" rx="5.2" ry="7" fill="url(#dxBotGlow)"/><ellipse cx="61" cy="47" rx="5.2" ry="7" fill="url(#dxBotGlow)"/><circle cx="37.5" cy="44.5" r="1.7" fill="#fff"/><circle cx="59.5" cy="44.5" r="1.7" fill="#fff"/></g>
  <path d="M42 57Q50 64 58 57" stroke="#75eaff" strokeWidth="2.8" strokeLinecap="round" fill="none"/>
  <path d="M12 47H18M82 47H88" stroke="#70e4ff" strokeWidth="2.5" strokeLinecap="round"/>
  <circle cx="28" cy="61" r="2" fill="#50d9ff"/><circle cx="72" cy="61" r="2" fill="#50d9ff"/>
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
        <span className="dx-chat-launcher-icon"><svg className="dx-robot-mark" viewBox="0 0 100 100" role="img" aria-label="Animated blue AI robot">
  <defs>
    <linearGradient id="dxBotArmor" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff"/><stop offset=".42" stopColor="#b9e9ff"/><stop offset="1" stopColor="#3189dc"/></linearGradient>
    <linearGradient id="dxBotGlass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#173d69"/><stop offset="1" stopColor="#06152b"/></linearGradient>
    <linearGradient id="dxBotGlow" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#9effff"/><stop offset="1" stopColor="#12a4ff"/></linearGradient>
    <linearGradient id="dxBotBody" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e8f8ff"/><stop offset="1" stopColor="#438bd0"/></linearGradient>
  </defs>
  <ellipse cx="50" cy="92" rx="27" ry="4.5" fill="#001d43" opacity=".35"/>
  <g className="dx-robot-antenna"><path d="M50 18V9" stroke="#d9f8ff" strokeWidth="4" strokeLinecap="round"/><circle cx="50" cy="7" r="6" fill="url(#dxBotGlow)" stroke="#fff" strokeWidth="2"/><circle cx="48" cy="5" r="1.8" fill="#fff" opacity=".9"/></g>
  <path d="M19 43L9 38Q4 37 5 44L8 60Q10 67 18 62L23 57M81 43L91 38Q96 37 95 44L92 60Q90 67 82 62L77 57" fill="url(#dxBotArmor)" stroke="#d8f5ff" strokeWidth="2"/>
  <path d="M26 70Q18 75 20 87Q21 92 28 91L39 87H61L72 91Q79 92 80 87Q82 75 74 70" fill="url(#dxBotBody)" stroke="#e8f9ff" strokeWidth="2"/>
  <rect x="38" y="73" width="24" height="15" rx="7" fill="#0b4c88" stroke="#bceeff" strokeWidth="2"/>
  <circle cx="50" cy="80.5" r="4" fill="url(#dxBotGlow)"/>
  <rect x="15" y="20" width="70" height="56" rx="22" fill="url(#dxBotArmor)" stroke="#f5fdff" strokeWidth="2.5"/>
  <path d="M22 36Q25 24 39 23H63Q77 24 80 36" fill="none" stroke="#fff" strokeWidth="3" opacity=".7"/>
  <rect x="22" y="29" width="56" height="39" rx="15" fill="url(#dxBotGlass)" stroke="#6fcaff" strokeWidth="1.8"/>
  <path d="M29 35Q50 27 71 35" stroke="#fff" strokeWidth="1.4" opacity=".2" fill="none"/>
  <g className="dx-robot-eyes"><ellipse cx="39" cy="47" rx="5.2" ry="7" fill="url(#dxBotGlow)"/><ellipse cx="61" cy="47" rx="5.2" ry="7" fill="url(#dxBotGlow)"/><circle cx="37.5" cy="44.5" r="1.7" fill="#fff"/><circle cx="59.5" cy="44.5" r="1.7" fill="#fff"/></g>
  <path d="M42 57Q50 64 58 57" stroke="#75eaff" strokeWidth="2.8" strokeLinecap="round" fill="none"/>
  <path d="M12 47H18M82 47H88" stroke="#70e4ff" strokeWidth="2.5" strokeLinecap="round"/>
  <circle cx="28" cy="61" r="2" fill="#50d9ff"/><circle cx="72" cy="61" r="2" fill="#50d9ff"/>
</svg></span>
      </button>
    </div>
  );
}
