"use client";

import { useEffect, useRef, useState } from "react";
import SiteHeader from "./components/SiteHeader";
import HowWeWork from "./components/HowWeWork";

const services = [
  { slug: "website-development", number: "01", title: "Website Development", text: "Fast, responsive websites designed to turn visitors into customers.", tag: "Web experiences", image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=85" },
  { slug: "wordpress-development", number: "02", title: "WordPress Development", text: "Flexible WordPress websites that are easy to manage and built to grow.", tag: "Content platforms", image: "https://images.unsplash.com/photo-1555099962-4199c345e5dd?auto=format&fit=crop&w=1200&q=85" },
  { slug: "shopify-development", number: "03", title: "Shopify Development", text: "Conversion-focused online stores made for smoother shopping experiences.", tag: "E-commerce", image: "https://images.unsplash.com/photo-1556740758-90de374c12ad?auto=format&fit=crop&w=1200&q=85" },
  { slug: "seo", number: "04", title: "Search Engine Optimization", text: "Practical SEO strategies that help the right customers find your business.", tag: "Organic growth", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=85" },
  { slug: "digital-marketing", number: "05", title: "Digital Marketing", text: "Connected campaigns that build awareness, generate leads, and support growth.", tag: "Performance", image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1200&q=85" },
  { slug: "graphic-design", number: "06", title: "Graphic Design", text: "Purposeful visual assets that make your brand easier to recognize and remember.", tag: "Creative studio", image: "https://images.unsplash.com/photo-1545235617-9465d2a55698?auto=format&fit=crop&w=900&q=85" },
  { slug: "branding", number: "07", title: "Branding", text: "A distinct brand identity, voice, and visual system built around your business.", tag: "Brand identity", image: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=1200&q=85" },
  { slug: "app-development", number: "08", title: "App Development", text: "Thoughtful mobile and web applications that solve real customer problems.", tag: "Digital products", image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=1200&q=85" },
  { slug: "ai-integration", number: "09", title: "AI Automation & Integration", text: "Smarter workflows and connected AI tools that reduce repetitive work and help your business move faster.", tag: "Intelligent workflows", image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=85" },
  { slug: "social-media-marketing", number: "10", title: "Social Media Marketing", text: "Creative social campaigns that grow brand awareness, reach the right audience, and turn attention into action.", tag: "Social growth", image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=85" },
  { slug: "video-editing", number: "11", title: "Video Editing", text: "Polished, engaging video content for your brand, campaigns, and social platforms.", tag: "Visual storytelling", image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=900&q=85" },
  { slug: "ebook-writing", number: "12", title: "eBook Writing & Publishing", text: "From ghostwriting and proofreading to formatting and Amazon KDP publishing, we help turn your ideas into polished eBooks.", tag: "Digital publishing", image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=1200&q=85" }
];

const projects = [
  { type: "WEB DESIGN & DEVELOPMENT", headline: "Build stunning web experiences.", title: "A website that works as hard as you do", detail: "Clear messaging, intuitive user experiences, and responsive development that guide visitors toward action.", image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=85", alt: "Modern web design workspace with laptop and code" },
  { type: "E-COMMERCE & SHOPIFY", headline: "Sell more. Grow faster.", title: "Turn great products into easier purchases", detail: "Thoughtful storefronts with smooth browsing, product discovery, and checkout experiences built for customers.", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=85", alt: "Premium retail product photography for an e-commerce storefront" },
  { type: "SEO & DIGITAL MARKETING", headline: "Be seen. Get more customers.", title: "Get found by the people who need you", detail: "Search strategy and focused campaigns that build visibility, attract qualified visitors, and support sustainable growth.", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85", alt: "Digital marketing analytics dashboard on a laptop" }
];

const faqs = [
  ["What does branding include for my business?", "Branding can include your visual identity, logo direction, colors, typography, messaging, and the guidelines that help your business look and sound consistent. We shape the scope around what your brand needs."],
  ["Can you create a brand identity from scratch?", "Yes. We can help define a clear creative direction and build an identity that reflects your business, connects with your audience, and gives your brand a distinctive presence."],
  ["Can you refresh or rebrand an existing business?", "Absolutely. We can review what is already working, identify what needs to evolve, and create a refreshed identity while keeping the important parts of your brand recognizable."],
  ["Will my branding stay consistent across digital platforms?", "We design with consistency in mind, so your brand can carry through your website, social media, marketing materials, and other customer touchpoints."],
  ["How long does a branding project take?", "Timelines depend on the size and complexity of the project, the deliverables, and feedback rounds. Once we understand your goals, we can outline a realistic schedule."]
];

function RollingStat({ value, suffix = "", decimals = 0 }: { value: number; suffix?: string; decimals?: number }) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || started) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setStarted(true);
      observer.disconnect();
      const duration = 1750;
      const start = performance.now();
      let frame = 0;
      const roll = (now: number) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setCount(Number((value * eased).toFixed(decimals)));
        if (progress < 1) frame = requestAnimationFrame(roll);
      };
      frame = requestAnimationFrame(roll);
      return () => cancelAnimationFrame(frame);
    }, { threshold: 0.2 });
    observer.observe(node);
    return () => observer.disconnect();
  }, [value, started, decimals]);

  const display = count.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  return <span className="stats-number" ref={ref} aria-label={value + suffix}><span key={display} className="stats-flip">{display}{suffix}</span></span>;
}

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span aria-hidden="true">{diagonal ? "↗" : "→"}</span>;
}

function BrandMark() {
  return (
    <a className="brand" href="#top" aria-label="Digitonix Experts home">
      <img className="brand-logo" src="/digitonix-logo.svg" alt="Digitonix Experts" />
    </a>
  );
}

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  return (
    <main id="top">
      <div className="announcement"><span className="status-dot" /> DIGITAL PARTNERS FOR AMBITIOUS BUSINESSES <span className="announcement-right">SERVING CLIENTS ACROSS THE UNITED STATES</span></div>
      <SiteHeader />

      <section className="hero">
        <div className="hero-grid" />
        <div className="container hero-inner">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-line" /> YOUR IDEAS. OUR DIGITAL EXPERTISE.</div>
            <h1>Make your next<br /><span>digital move</span><br />your best one.</h1>
            <p className="hero-lede">We help businesses build a stronger online presence with smart strategy, standout creative, and digital experiences designed to move them forward.</p>
            <div className="hero-actions">
              <a className="button button-blue" href="#contact">Start a project <Arrow diagonal /></a>
              <a className="text-link" href="#services">Explore what we do <Arrow /></a>
            </div>
            <div className="hero-proof"><div className="proof-avatars" aria-label="Business consultant team"><img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=96&h=96&fit=crop&crop=faces" alt="Business consultant portrait" /><img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=96&h=96&fit=crop&crop=faces" alt="Business consultant portrait" /><img src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=96&h=96&fit=crop&crop=faces" alt="Business consultant portrait" /></div><p><strong>One team. More possibilities.</strong><br />Strategy, creativity, and technology under one roof.</p></div>
          </div>
          <div className="hero-art hero-video-art" aria-label="Technology and laptop video">
            <video className="hero-video" autoPlay muted loop playsInline preload="metadata" poster="/digitonix-hero.svg" aria-label="Technology, laptop and work video">
              <source src="https://cdn.pixabay.com/video/2025/04/23/273929_large.mp4" type="video/mp4" media="(max-width: 760px)" />
              <source src="https://cdn.pixabay.com/video/2025/04/23/273921_large.mp4" type="video/mp4" />
            </video>
            <div className="hero-video-shade" />
            
            <div className="hero-image-caption"><span className="image-live-dot" /> DIGITAL IDEAS. CONNECTED.</div>
          </div>
        </div>
      </section>

      <section className="dx-marquee-stack" aria-label="Welcome and Digitonix Experts services">
        <div className="dx-welcome-marquee"><div className="dx-marquee-track dx-welcome-track"><span>WELCOME TO <span className="dx-welcome-brand">DIGITONIX EXPERTS</span></span><span>WELCOME TO <span className="dx-welcome-brand">DIGITONIX EXPERTS</span></span><span>WELCOME TO <span className="dx-welcome-brand">DIGITONIX EXPERTS</span></span><span>WELCOME TO <span className="dx-welcome-brand">DIGITONIX EXPERTS</span></span><span>WELCOME TO <span className="dx-welcome-brand">DIGITONIX EXPERTS</span></span><span>WELCOME TO <span className="dx-welcome-brand">DIGITONIX EXPERTS</span></span><span>WELCOME TO <span className="dx-welcome-brand">DIGITONIX EXPERTS</span></span><span>WELCOME TO <span className="dx-welcome-brand">DIGITONIX EXPERTS</span></span></div></div>
        <div className="dx-services-marquee"><div className="dx-marquee-track dx-services-track"><div className="dx-services-group"><span className="dx-service-chip"><i aria-hidden="true">🖥️</i><b>WEBSITE DESIGN</b></span><span className="dx-service-chip"><i aria-hidden="true">🤖</i><b>AI AUTOMATION</b></span><span className="dx-service-chip"><i aria-hidden="true">🎨</i><b>GRAPHIC DESIGN</b></span><span className="dx-service-chip"><i aria-hidden="true">✍️</i><b>CONTENT WRITING</b></span><span className="dx-service-chip"><i aria-hidden="true">📄</i><b>GRANT WRITING</b></span><span className="dx-service-chip"><i aria-hidden="true">📚</i><b>eBOOKS</b></span><span className="dx-service-chip"><i aria-hidden="true">🛍️</i><b>SHOPIFY</b></span><span className="dx-service-chip"><i aria-hidden="true">📦</i><b>AMAZON</b></span><span className="dx-service-chip"><i aria-hidden="true">🛒</i><b>E-COMMERCE</b></span><span className="dx-service-chip"><i aria-hidden="true">🌐</i><b>WORDPRESS</b></span><span className="dx-service-chip"><i aria-hidden="true">🔎</i><b>SEO</b></span><span className="dx-service-chip"><i aria-hidden="true">📣</i><b>DIGITAL MARKETING</b></span><span className="dx-service-chip"><i aria-hidden="true">📱</i><b>SOCIAL MEDIA</b></span><span className="dx-service-chip"><i aria-hidden="true">✨</i><b>BRANDING</b></span><span className="dx-service-chip"><i aria-hidden="true">🎬</i><b>VIDEO EDITING</b></span></div><div className="dx-services-group" aria-hidden="true"><span className="dx-service-chip"><i aria-hidden="true">🖥️</i><b>WEBSITE DESIGN</b></span><span className="dx-service-chip"><i aria-hidden="true">🤖</i><b>AI AUTOMATION</b></span><span className="dx-service-chip"><i aria-hidden="true">🎨</i><b>GRAPHIC DESIGN</b></span><span className="dx-service-chip"><i aria-hidden="true">✍️</i><b>CONTENT WRITING</b></span><span className="dx-service-chip"><i aria-hidden="true">📄</i><b>GRANT WRITING</b></span><span className="dx-service-chip"><i aria-hidden="true">📚</i><b>eBOOKS</b></span><span className="dx-service-chip"><i aria-hidden="true">🛍️</i><b>SHOPIFY</b></span><span className="dx-service-chip"><i aria-hidden="true">📦</i><b>AMAZON</b></span><span className="dx-service-chip"><i aria-hidden="true">🛒</i><b>E-COMMERCE</b></span><span className="dx-service-chip"><i aria-hidden="true">🌐</i><b>WORDPRESS</b></span><span className="dx-service-chip"><i aria-hidden="true">🔎</i><b>SEO</b></span><span className="dx-service-chip"><i aria-hidden="true">📣</i><b>DIGITAL MARKETING</b></span><span className="dx-service-chip"><i aria-hidden="true">📱</i><b>SOCIAL MEDIA</b></span><span className="dx-service-chip"><i aria-hidden="true">✨</i><b>BRANDING</b></span><span className="dx-service-chip"><i aria-hidden="true">🎬</i><b>VIDEO EDITING</b></span></div></div></div>
      </section>

      <section className="section services-section" id="services">
        <div className="container">
          <div className="section-heading split-heading"><div><div className="eyebrow"><span className="eyebrow-line" /> WHAT WE DO</div><h2>Everything you need<br />to <span>stand out online.</span></h2></div><p>From the first spark of an idea to the next stage of growth, we bring the right mix of creative and technical expertise to your corner.</p></div>
          <div className="services-grid">{services.map((service) => <article className="service-card" key={service.number}><div className="service-top"><span>{service.number}</span><span className="service-arrow"><Arrow diagonal /></span></div><div className="service-tag">{service.tag}</div><div className="service-image-wrap"><img className="service-image" src={service.image} alt={service.title + " service"} loading="lazy" onError={(event) => { event.currentTarget.style.display = "none"; }} /></div><h3>{service.title}</h3><p>{service.text}</p><a href={"/services/" + service.slug} className="service-link">Explore service <Arrow /></a></article>)}</div>
          <div className="services-bottom"><span>NOT SURE WHERE TO START?</span><a href="#contact">Tell us what you’re working on <Arrow diagonal /></a></div>
        </div>
      </section>

      <section className="home-stats-section" aria-label="Digitonix Experts results">
        <div className="container">
          <div className="home-stats-grid">
            <article className="home-stat-card"><RollingStat value={14} suffix="K+" /><h3>Project Done</h3></article>
            <article className="home-stat-card"><RollingStat value={12} suffix="K+" /><h3>Happy Clients</h3></article>
            <article className="home-stat-card"><RollingStat value={4.8} decimals={1} /><h3>Client Rating</h3></article>
            <article className="home-stat-card"><RollingStat value={34} suffix="+" /><h3>Award Winning</h3></article>
          </div>
        </div>
      </section>

      <section className="about-section section" id="about">
        <div className="container about-grid">
          <div className="about-visual"><div className="about-office-photo"><img src="/digitonix-office.webp" alt="Digitonix Experts office interior and team workspace" loading="lazy" /><div className="about-photo-label"><span className="note-star">✳</span><p>Good digital work<br /><b>starts with listening.</b></p></div></div></div>
          <div className="about-copy"><div className="eyebrow"><span className="eyebrow-line" /> A LITTLE ABOUT US</div><h2>More than a service provider.<br /><span>A team in your corner.</span></h2><p className="about-lede">At Digitonix Experts, we believe your digital presence should do more than look good. It should make your business easier to discover, trust, and choose.</p><p>That’s why we bring strategy, design, development, and marketing together—so every part of your online presence works toward the same goal. Clear thinking, collaborative work, and solutions shaped around your business come first.</p><a className="button button-outline" href="#contact">Get to know us <Arrow diagonal /></a></div>
        </div>
      </section>


      <section className="section automation-section" id="ai-automation">
        <div className="container">
          <div className="section-heading split-heading">
            <div><div className="eyebrow"><span className="eyebrow-line" /> SMARTER BUSINESS SYSTEMS</div><h2>Make room for<br /><span>what matters most.</span></h2></div>
            <p>Practical AI and automation solutions that help reduce repetitive work, respond faster, and keep your business moving.</p>
          </div>
          <div className="automation-grid">
            <article className="automation-card"><span className="automation-kicker">CUSTOMER EXPERIENCE</span><h3>AI Customer Support</h3><p>Helpful AI assistants that answer common questions, guide visitors, and connect customers with the right next step.</p><span className="automation-card-link">RESPOND WITH MORE CLARITY <b>↗</b></span></article>
            <article className="automation-card"><span className="automation-kicker">LEAD OPERATIONS</span><h3>Lead Management</h3><p>Capture inquiries, organize lead details, and route opportunities to the right person without unnecessary manual steps.</p><span className="automation-card-link">KEEP GOOD LEADS MOVING <b>↗</b></span></article>
            <article className="automation-card"><span className="automation-kicker">CONNECTED WORKFLOWS</span><h3>Workflow Automation</h3><p>Connect everyday tools and automate repeatable tasks, notifications, and handoffs around the way your team works.</p><span className="automation-card-link">SIMPLIFY THE EVERYDAY <b>↗</b></span></article>
          </div>
          <div className="automation-bottom"><span>BUILT AROUND YOUR BUSINESS — NOT A ONE-SIZE-FITS-ALL TEMPLATE</span><a href="#contact">Explore AI automation <Arrow diagonal /></a></div>
        </div>
      </section>

      <HowWeWork variant="home" />

      <section className="work-section section">
        <div className="container">
          <div className="section-heading split-heading"><div><div className="eyebrow"><span className="eyebrow-line" /> WHAT WE CAN DO FOR YOU</div><h2>Make your next move<br /><span>your best one yet.</span></h2></div><p>From your first website to your next stage of growth, we bring the right mix of strategy, design, and technology to help your business move forward.</p></div>
          <div className="projects-grid">{projects.map((project, index) => <article className="project-card" key={project.title}><div className="project-art project-real-art"><img className="project-real-image" src={project.image} alt={project.alt} loading="lazy" /><div className="project-image-overlay"><span>{project.type}</span><strong>{project.headline}</strong><small>Digitonix Experts · Digital growth</small></div></div><div className="project-caption"><div><h3>{project.title}</h3><p>{project.detail}</p></div><a className="project-link" href="#contact" aria-label={"Discuss " + project.type}>↗</a></div></article>)}</div>
          <div className="portfolio-note"><span>DX</span> STRATEGY FIRST <i>✳</i> MADE FOR YOUR BUSINESS <i>✳</i> FOCUSED ON REAL PROGRESS</div>
        </div>
      </section>


      <section className="section reviews-section" id="reviews">
        <div className="container">
          <div className="section-heading split-heading">
            <div><div className="eyebrow"><span className="eyebrow-line" /> CLIENT FEEDBACK</div><h2>Good work.<br /><span>Thoughtful partnerships.</span></h2></div>
          </div>
          <div className="reviews-carousel" aria-label="Auto-scrolling client testimonials">
            <div className="reviews-track">
              <article className="review-card review-slide"><div className="review-card-top"><img className="review-photo" src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=160&h=160&q=80" alt="Client profile portrait" loading="lazy" /><div><strong>James R.</strong></div></div><div className="review-stars" aria-label="Five star rating">★★★★★</div><p>“We came in with a rough idea and a long list of things our website needed to do. The team helped us prioritize the important pages, tighten the messaging, and shape a design that feels much more like our business. The check-ins made the process easy to follow.”</p><div className="review-card-foot"><span>5.0 ★</span></div></article>
              <article className="review-card review-slide"><div className="review-card-top"><img className="review-photo" src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=160&h=160&q=80" alt="Client profile portrait" loading="lazy" /><div><strong>Sarah M.</strong></div></div><div className="review-stars" aria-label="Five star rating">★★★★★</div><p>“Our store had grown over time and the customer journey was starting to feel cluttered. The team mapped out a simpler shopping flow and a more consistent product layout. I appreciated that the recommendations were explained in plain English.”</p><div className="review-card-foot"><span>5.0 ★</span></div></article>
              <article className="review-card review-slide"><div className="review-card-top"><img className="review-photo" src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=160&h=160&q=80" alt="Client profile portrait" loading="lazy" /><div><strong>Michael Carter</strong></div></div><div className="review-stars" aria-label="Five star rating">★★★★★</div><p>“I liked that the conversations started with our goals rather than jumping straight into design. The recommendations were practical, the milestones were clear, and we always knew what the next step was. It felt like a thoughtful working partnership.”</p><div className="review-card-foot"><span>5.0 ★</span></div></article>
              <article className="review-card review-slide"><div className="review-card-top"><img className="review-photo" src="https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=160&h=160&q=80" alt="Client profile portrait" loading="lazy" /><div><strong>Olivia Bennett</strong></div></div><div className="review-stars" aria-label="Five star rating">★★★★★</div><p>“We had a logo and a few scattered ideas, but no consistent visual direction. The sample brand direction brought the colors, typography, and tone together in a way that gave our team a clearer starting point.”</p><div className="review-card-foot"><span>5.0 ★</span></div></article>
              <article className="review-card review-slide"><div className="review-card-top"><img className="review-photo" src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=160&h=160&q=80" alt="Client profile portrait" loading="lazy" /><div><strong>David Wilson</strong></div></div><div className="review-stars" aria-label="Five star rating">★★★★★</div><p>“As an early-stage business, we needed someone to help separate the must-haves from the nice-to-haves. The team broke the project into manageable steps, answered our questions, and kept the scope focused.”</p><div className="review-card-foot"><span>5.0 ★</span></div></article>
              <article className="review-card review-slide review-slide-copy"><div className="review-card-top"><img className="review-photo" src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=160&h=160&q=80" alt="Client profile portrait" loading="lazy" aria-hidden="true" /><div><strong>James R.</strong></div></div><div className="review-stars" aria-label="Five star rating">★★★★★</div><p>“We came in with a rough idea and a long list of things our website needed to do. The team helped us prioritize the important pages, tighten the messaging, and shape a design that feels much more like our business. The check-ins made the process easy to follow.”</p><div className="review-card-foot"><span>5.0 ★</span></div></article>
              <article className="review-card review-slide review-slide-copy"><div className="review-card-top"><img className="review-photo" src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=160&h=160&q=80" alt="Client profile portrait" loading="lazy" aria-hidden="true" /><div><strong>Sarah M.</strong></div></div><div className="review-stars" aria-label="Five star rating">★★★★★</div><p>“Our store had grown over time and the customer journey was starting to feel cluttered. The team mapped out a simpler shopping flow and a more consistent product layout. I appreciated that the recommendations were explained in plain English.”</p><div className="review-card-foot"><span>5.0 ★</span></div></article>
              <article className="review-card review-slide review-slide-copy"><div className="review-card-top"><img className="review-photo" src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=160&h=160&q=80" alt="Client profile portrait" loading="lazy" aria-hidden="true" /><div><strong>Michael Carter</strong></div></div><div className="review-stars" aria-label="Five star rating">★★★★★</div><p>“I liked that the conversations started with our goals rather than jumping straight into design. The recommendations were practical, the milestones were clear, and we always knew what the next step was. It felt like a thoughtful working partnership.”</p><div className="review-card-foot"><span>5.0 ★</span></div></article>
              <article className="review-card review-slide review-slide-copy"><div className="review-card-top"><img className="review-photo" src="https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=160&h=160&q=80" alt="Client profile portrait" loading="lazy" aria-hidden="true" /><div><strong>Olivia Bennett</strong></div></div><div className="review-stars" aria-label="Five star rating">★★★★★</div><p>“We had a logo and a few scattered ideas, but no consistent visual direction. The sample brand direction brought the colors, typography, and tone together in a way that gave our team a clearer starting point.”</p><div className="review-card-foot"><span>5.0 ★</span></div></article>
              <article className="review-card review-slide review-slide-copy"><div className="review-card-top"><img className="review-photo" src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=160&h=160&q=80" alt="Client profile portrait" loading="lazy" aria-hidden="true" /><div><strong>David Wilson</strong></div></div><div className="review-stars" aria-label="Five star rating">★★★★★</div><p>“As an early-stage business, we needed someone to help separate the must-haves from the nice-to-haves. The team broke the project into manageable steps, answered our questions, and kept the scope focused.”</p><div className="review-card-foot"><span>5.0 ★</span></div></article>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-band"><div className="container cta-inner"><div><div className="eyebrow eyebrow-light"><span className="eyebrow-line" /> READY WHEN YOU ARE</div><h2>Your next big idea<br />deserves a <em>great team.</em></h2></div><a className="button button-white" href="#contact">Let’s make it happen <Arrow diagonal /></a><div className="cta-orb" /></div></section>

      <section className="section faq-section" id="faq"><div className="container faq-grid"><div><div className="eyebrow"><span className="eyebrow-line" /> BRANDING & IDENTITY</div><h2>Frequently<br /><span>Asked Questions.</span></h2><p>Want to build a brand people recognize and remember? Here are a few helpful answers to get you started.</p><a className="text-link" href="#contact">Talk about your brand <Arrow /></a></div><div className="faq-list">{faqs.map(([question, answer], index) => <div className={openFaq === index ? "faq-item faq-active" : "faq-item"} key={question}><button onClick={() => setOpenFaq(openFaq === index ? null : index)} aria-expanded={openFaq === index}><span>{question}</span><i>{openFaq === index ? "−" : "+"}</i></button>{openFaq === index && <p>{answer}</p>}</div>)}</div></div></section>

      <section className="contact-section section" id="contact"><div className="container contact-grid"><div className="contact-copy"><div className="eyebrow eyebrow-light"><span className="eyebrow-line" /> LET’S START A CONVERSATION</div><h2>Tell us what<br />you’re <em>building.</em></h2><p>Have a project in mind, a challenge to solve, or just want to explore what’s possible? We’d love to hear from you.</p><div className="contact-promise"><span>✳</span><p><b>No pressure. Just a good conversation.</b><small>Share a few details and we’ll take it from there.</small></p></div><div className="contact-coordinates"><span>DIGITONIX EXPERTS</span><span>UNITED STATES · WORKING WORLDWIDE</span></div></div><div className="contact-form-wrap"><form className="contact-form" onSubmit={(event) => { event.preventDefault(); setSubmitted(true); }}><div className="form-heading"><span>PROJECT INQUIRY</span><span>LET’S TALK ↗</span></div>{submitted ? <div className="form-success"><span>✓</span><h3>Thanks for reaching out.</h3><p>Your inquiry details are ready. Please connect your business email to activate message delivery on this form.</p><button type="button" className="button button-blue" onClick={() => setSubmitted(false)}>Send another inquiry</button></div> : <><label>Your name<input required name="name" placeholder="Jane Smith" /></label><label>Work email<input required type="email" name="email" placeholder="jane@company.com" /></label><label>What do you need help with?<select name="service" defaultValue=""><option value="" disabled>Select a service</option>{services.map((service) => <option key={service.number}>{service.title}</option>)}<option>Not sure yet</option></select></label><label>Tell us a little about your project<textarea name="message" rows={4} placeholder="A few details about your goals, timeline, or ideas..." /></label><button className="button button-blue form-submit" type="submit">Send project inquiry <Arrow diagonal /></button><p className="form-privacy">Your details are only for discussing your project.</p></>}</form></div></div></section>

    </main>
  );
}
