"use client";

import SiteHeader from "../components/SiteHeader";
import Link from "next/link";
import { FormEvent, useState } from "react";

export default function ContactPage() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formElement = event.currentTarget;
    setStatus("sending");
    setError("");
    const form = new FormData(formElement);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.get("name"),
          email: form.get("email"),
          phone: form.get("phone"),
          service: form.get("service"),
          message: form.get("message"),
        }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Unable to send your inquiry.");
      setStatus("success");
      formElement.reset();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to send your inquiry. Please try again.");
      setStatus("error");
    }
  }

  return <main className="service-page">
    <SiteHeader />
    <section className="service-hero contact-page-hero contact-page-hero-photo contact-page-hero-video" style={{ backgroundColor: "#071D49" }}><video className="contact-hero-video" autoPlay muted loop playsInline preload="metadata" poster="https://images.pexels.com/photos/36733315/pexels-photo-36733315.jpeg?auto=compress&cs=tinysrgb&w=2400" aria-hidden="true"><source src="https://videos.pexels.com/video-files/3245306/3245306-hd_1920_1080_25fps.mp4" type="video/mp4" /></video><div className="contact-hero-video-overlay" aria-hidden="true" /><div className="container">
      <div className="service-hero-grid contact-page-hero-grid"><div>
        <h1>Contact <span>Us</span></h1>
        <p className="service-intro"><strong>You've Made It to the Right Place!</strong><br /><br />Your business deserves more than ordinary solutions. At Digitonix Experts, we're here to turn your ideas into opportunities, challenges into solutions, and ambitions into measurable growth. From building your digital presence to taking your business to the next level, we're ready to make it happen.</p>
        <p className="service-intro"><strong>Let's connect today and start building your success story.</strong></p>
        <div className="hero-actions"><a className="button button-blue" href="#contact-form">Send an inquiry <span aria-hidden="true">↗</span></a><Link className="text-link" href="/#services">Explore our services →</Link></div>
      </div></div>
    </div></section>
    <section className="section contact-page-content" id="contact-form"><div className="container contact-page-grid">
      <div><div className="eyebrow"><span className="eyebrow-line" /> PROJECT INQUIRIES</div><h2>Start with a<br /><span>conversation.</span></h2><p>Share the basics and think through the right direction for your project. We work with businesses across the United States.</p><div className="contact-page-note"><b>We’re ready to hear from you</b><p>Send your project details through the secure inquiry form. Our team will review your message and get back to you.</p></div><Link href="/privacy-policy" className="text-link">Read our Privacy Policy →</Link>
        <div className="contact-info-cards">
          <a className="contact-info-card" href="https://maps.google.com/?q=Williams+Tower,+2800+Post+Oak+Blvd,+Houston,+TX+77056" target="_blank" rel="noopener noreferrer">
            <span className="contact-info-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 21s7-6.1 7-12a7 7 0 1 0-14 0c0 5.9 7 12 7 12Z"/><circle cx="12" cy="9" r="2.4"/></svg></span>
            <span className="contact-info-copy"><strong>Head Office</strong><small>Williams Tower, 2800 Post Oak Blvd, Houston, TX 77056</small></span>
          </a>
          <a className="contact-info-card" href="mailto:info@digitonixexperts.com">
            <span className="contact-info-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></svg></span>
            <span className="contact-info-copy"><strong>Email Support</strong><small>info@digitonixexperts.com</small></span>
          </a>
          <a className="contact-info-card" href="tel:+17133255962">
            <span className="contact-info-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M6.6 3.5 9.4 3l2 4.8-2.1 1.7a15 15 0 0 0 5.2 5.2l1.7-2.1 4.8 2-.5 2.8a2 2 0 0 1-2.2 1.6A16.5 16.5 0 0 1 5 5.7a2 2 0 0 1 1.6-2.2Z"/></svg></span>
            <span className="contact-info-copy"><strong>Let's Talk</strong><small>+1 (713) 325-5962</small></span>
          </a>
          <div className="contact-info-card">
            <span className="contact-info-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/></svg></span>
            <span className="contact-info-copy"><strong>Working Hours</strong><small>Monday – Friday<br/>06am – 09pm</small></span>
          </div>
        </div></div>
      <form className="contact-form contact-page-form" onSubmit={handleSubmit}>
        <div className="form-heading" style={{ color: "#000000", fontSize: "10px", fontWeight: 800 }}><span>PROJECT INQUIRY</span><span>LET’S TALK ↗</span></div>
        {status === "success" ? <div className="form-success"><span>✓</span><h3>Thank you for reaching out!</h3><p>Your inquiry has been sent successfully. Our team will be in touch soon.</p><button type="button" className="button button-blue" onClick={() => setStatus("idle")}>Send another inquiry</button></div> : <>
          <label>Your name<input required name="name" placeholder="Jane Smith" /></label>
          <label>Email address<input required type="email" name="email" placeholder="you@example.com" /></label>
          <label>Phone number <span>(optional)</span><input type="tel" name="phone" autoComplete="tel" placeholder="+1 (555) 123-4567" /></label>
          <label>What do you need help with?<select name="service" defaultValue=""><option value="" disabled>Select a service</option>{["Website Development","WordPress Development","Shopify Development","SEO","Social Media Management","Social Media Marketing","eBook Writing & Publishing","Grant Writing","Video Editing","Branding","App Development","Not sure yet"].map((x) => <option key={x}>{x}</option>)}</select></label>
          <label>Tell us about your project<textarea required name="message" rows={5} placeholder="A few details about your goals, timeline, or ideas..." /></label>
          {status === "error" && <p role="alert" className="form-privacy">{error}</p>}
          <button className="button button-blue form-submit" type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending..." : "Send inquiry"} <span aria-hidden="true">↗</span></button>
          <p className="form-privacy">Your details are used only to respond to your inquiry.</p>
        </>}
      </form>
    </div></section>
    <section className="contact-social-section"><div className="container contact-social-inner"><div><div className="eyebrow"><span className="eyebrow-line" /> STAY CONNECTED</div><h2>Follow <span>Digitonix Experts.</span></h2><p>Connect with us on social media for updates, insights, and our latest work.</p></div><div className="contact-social-actions"><a className="contact-social-link contact-facebook" href="https://www.facebook.com/profile.php?id=61596428828611" target="_blank" rel="noopener noreferrer" aria-label="Visit Digitonix Experts on Facebook"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.4 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.5 1.6-1.5h1.7V3.1c-.3 0-1.4-.1-2.6-.1-2.6 0-4.4 1.6-4.4 4.5v2.1H7v3.2h2.7V21h3.7Z" fill="currentColor"/></svg><span>Facebook</span></a><a className="contact-social-link contact-instagram" href="https://www.instagram.com/digitonixexperts/" target="_blank" rel="noopener noreferrer" aria-label="Visit Digitonix Experts on Instagram"><svg viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="contactInstagramGradient" x1="0" y1="1" x2="1" y2="0"><stop offset="0%" stopColor="#FFD600"/><stop offset="35%" stopColor="#FF7A00"/><stop offset="65%" stopColor="#FF0069"/><stop offset="100%" stopColor="#D300C5"/></linearGradient></defs><rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5" fill="none" stroke="url(#contactInstagramGradient)" strokeWidth="2.5"/><circle cx="12" cy="12" r="4" fill="none" stroke="url(#contactInstagramGradient)" strokeWidth="2.3"/><circle cx="17.7" cy="6.5" r="1.35" fill="#FF7A00"/></svg><span>Instagram</span></a><a className="contact-social-link contact-linkedin" href="https://www.linkedin.com/company/digitonix-experts" target="_blank" rel="noopener noreferrer" aria-label="Visit Digitonix Experts on LinkedIn"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.2 8.7H2.1V21h3.1V8.7ZM3.65 3a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6ZM21.9 13.9c0-3.7-2-5.4-4.7-5.4a4.1 4.1 0 0 0-3.7 2V8.7h-3.1V21h3.1v-6.1c0-1.6.3-3.2 2.3-3.2s2.1 1.9 2.1 3.3V21H21v-6.8l.9-.3Z" fill="currentColor"/></svg><span>LinkedIn</span></a><a className="contact-social-link contact-pinterest" href="https://www.pinterest.com/digitonixexperts/" target="_blank" rel="noopener noreferrer" aria-label="Visit Digitonix Experts on Pinterest"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-3.6 19.3c0-.8 0-1.8.2-2.7l1.3-5.4s-.3-.6-.3-1.5c0-1.4.8-2.5 1.9-2.5.9 0 1.3.7 1.3 1.5 0 .9-.6 2.3-.9 3.6-.3 1.1.5 2 1.6 2 1.9 0 3.2-2.4 3.2-5.2 0-2.1-1.4-3.7-4-3.7-2.9 0-4.7 2.2-4.7 4.6 0 .8.2 1.4.6 1.9.2.2.2.3.1.6l-.2.8c-.1.3-.3.4-.6.3-1.3-.5-1.9-1.9-1.9-3.5 0-2.6 2.2-5.8 6.8-5.8 3.6 0 6 2.6 6 5.4 0 3.7-2.1 6.5-5.1 6.5-1 0-2-.6-2.3-1.2l-.7 2.8c-.2 1-.8 1.9-1.2 2.6A10 10 0 1 0 12 2Z" fill="currentColor"/></svg><span>Pinterest</span></a><a className="contact-social-link contact-x" href="https://x.com/digitonixexpert" target="_blank" rel="noopener noreferrer" aria-label="Visit Digitonix Experts on X"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3l-5-7.2L5.6 22H2.4l7.3-8.4L1.8 2h6.5l4.5 6.6L18.9 2Zm-1.1 18h1.7L7.3 3.9H5.5L17.8 20Z" fill="currentColor"/></svg><span>X</span></a><a className="contact-social-link contact-tiktok" href="https://www.tiktok.com/@digitonixexpertss" target="_blank" rel="noopener noreferrer" aria-label="Visit Digitonix Experts on TikTok"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19.6 7.2a6.8 6.8 0 0 1-4.2-1.4v8.1a6.1 6.1 0 1 1-5.3-6v3.3a2.8 2.8 0 1 0 2 2.7V2h3.3c.2 2.1 1.9 3.8 4.2 4v1.2Z" fill="currentColor"/></svg><span>TikTok</span></a></div></div></section>
  </main>;
}
