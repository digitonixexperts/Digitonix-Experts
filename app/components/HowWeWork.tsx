"use client";

import { useEffect, useRef } from "react";

type Stage = { number: string; title: string; short: string; detail: string; icon: "discover" | "plan" | "create" | "grow" };

const stages: Stage[] = [
  { number: "01", title: "Discover", short: "We understand your business, goals, audience, and challenges.", detail: "Every successful project starts with understanding. We explore your business, target audience, challenges, and objectives to identify the right opportunities.", icon: "discover" },
  { number: "02", title: "Strategize", short: "We create a customized roadmap aligned with your objectives.", detail: "We develop a customized roadmap tailored to your business goals, ensuring every decision has a clear purpose and direction.", icon: "plan" },
  { number: "03", title: "Create", short: "We transform ideas into professional digital experiences.", detail: "Our creative and technical team transforms your vision into powerful digital experiences through innovative design, modern technology, and precision.", icon: "create" },
  { number: "04", title: "Grow", short: "We launch, optimize, and help your business achieve sustainable growth.", detail: "We bring your project to life, test every detail, and help your business grow through continuous optimization and ongoing improvements.", icon: "grow" }
];

function StageIcon({ type }: { type: Stage["icon"] }) {
  return <svg className={`how-icon how-icon-${type}`} viewBox="0 0 64 64" fill="none" aria-hidden="true">
    {type === "discover" && <><circle cx="27" cy="27" r="15" stroke="currentColor" strokeWidth="2.4"/><path d="m38 38 13 13M21 27h12M27 21v12" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"/><circle cx="27" cy="27" r="7" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2 3"/></>}
    {type === "plan" && <><path d="M12 48 29 16l23 32H12Z" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round"/><path d="M20 40h28M29 16l7 24" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/><circle cx="29" cy="16" r="4" fill="#DCEBFA" stroke="currentColor" strokeWidth="2"/><circle cx="12" cy="48" r="4" fill="#DCEBFA" stroke="currentColor" strokeWidth="2"/><circle cx="52" cy="48" r="4" fill="#DCEBFA" stroke="currentColor" strokeWidth="2"/></>}
    {type === "create" && <><rect x="9" y="13" width="46" height="37" rx="5" stroke="currentColor" strokeWidth="2.3"/><path d="M9 23h46M17 18h.1M22 18h.1M27 18h.1" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/><path d="m23 34-5 5 5 5m18-10 5 5-5 5m-6-12-4 14" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></>}
    {type === "grow" && <><path d="M32 53V30" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"/><path d="M32 30c-1-13 7-21 21-22 0 14-7 23-21 22Z" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round"/><path d="M32 39C30 29 23 24 11 25c1 12 8 18 21 14" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round"/><path d="m32 30 13-13M32 39 19 29" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></>}
  </svg>;
}

function RevealStages({ detailed }: { detailed: boolean }) {
  return <div className={detailed ? "how-stage-grid how-stage-grid-detailed" : "how-stage-grid"}>
    {stages.map((stage) => <article className="how-stage-card how-reveal" key={stage.number}>
      <div className="how-stage-top"><span className="how-stage-number">{stage.number}</span></div>
      <h3>{detailed && stage.number === "01" ? "Discover & Understand" : detailed && stage.number === "02" ? "Strategize & Plan" : detailed && stage.number === "03" ? "Design & Develop" : detailed && stage.number === "04" ? "Launch & Grow" : stage.title}</h3>
      <p>{detailed ? stage.detail : stage.short}</p>
      <span className="how-stage-index">{stage.number} <i/> {detailed ? "OUR APPROACH" : "THE PROCESS"}</span>
    </article>)}
  </div>;
}

function StrategyArtwork() {
  return <div className="how-artwork how-reveal" aria-label="Animated three-dimensional illustration of the Digitonix Experts digital strategy">
    <div className="how-art-orbit how-art-orbit-a"/><div className="how-art-orbit how-art-orbit-b"/>
    <div className="how-art-orbit how-art-orbit-c"/>
    <span className="how-art-3d-cube how-art-cube-one"/><span className="how-art-3d-cube how-art-cube-two"/>
    <span className="how-art-3d-sphere how-art-sphere-one"/><span className="how-art-3d-sphere how-art-sphere-two"/>
    <span className="how-art-spark how-art-spark-one">✳</span><span className="how-art-spark how-art-spark-two">✦</span>
    <div className="how-art-core"><span className="how-art-core-mark"><img src="/icon.svg" alt="Digitonix Experts DX logo"/></span><strong>Digital strategy</strong><small>One connected direction</small><div className="how-art-core-line"/></div>
    <div className="how-art-wheel" aria-label="Creative, development, marketing and analytics orbit around the DX core">
      <div className="how-art-panel how-art-panel-design"><span className="how-art-panel-icon">✳</span><div><b>Creative & design</b><small>Brand experiences</small></div><i className="how-art-status"/></div>
      <div className="how-art-panel how-art-panel-dev"><span className="how-art-panel-icon">⌘</span><div><b>Development</b><small>Digital products</small></div><i className="how-art-status"/></div>
      <div className="how-art-panel how-art-panel-marketing"><span className="how-art-panel-icon">↗</span><div><b>Marketing</b><small>Audience growth</small></div><i className="how-art-status"/></div>
      <div className="how-art-panel how-art-panel-analytics"><span className="how-art-panel-icon">▥</span><div><b>Analytics</b><small>Insights & progress</small></div><div className="how-art-mini-bars"><i/><i/><i/><i/><i/></div></div>
    </div>
    <span className="how-art-dot how-art-dot-one"/><span className="how-art-dot how-art-dot-two"/><span className="how-art-dot how-art-dot-three"/>
  </div>;
}

export default function HowWeWork({ variant }: { variant: "home" | "about" }) {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const node = root.current;
    if (!node) return;
    const targets = node.querySelectorAll(".how-reveal");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      targets.forEach((item) => item.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          (entry.target as HTMLElement).classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
    targets.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  if (variant === "home") return <section className="how-section how-home-section" ref={root}>
    <div className="container">
      <div className="how-heading how-heading-home">
        <div><div className="eyebrow"><span className="eyebrow-line"/> OUR PROCESS</div><h2>How We <span>Work</span></h2></div>
        <p>Great results start with the right approach. Our streamlined process turns your business vision into powerful digital solutions, from the first conversation to long-term growth.</p>
      </div>
      <div className="how-timeline"><RevealStages detailed={false}/></div>
      <div className="how-home-cta"><span>Ready to take the next step?</span><a className="button button-blue" href="/contact">Let’s Talk <b>↗</b></a></div>
    </div>
  </section>;

  return <section className="how-section how-about-section" ref={root}>
    <div className="container">
      <div className="how-heading how-heading-about">
        <div><div className="eyebrow"><span className="eyebrow-line"/> OUR APPROACH</div><h2>How We <span>Work</span></h2></div>
        <p>Great results don’t happen by accident. They come from a clear strategy, thoughtful execution, and a team that understands your vision. Here’s how we turn your business goals into digital success.</p>
      </div>
      <div className="how-about-feature">
        <div className="how-about-intro how-reveal"><span className="how-feature-kicker">A CLEAR PATH FROM IDEA TO IMPACT</span><h3>Good work is a process.<br/><span>Great work is a partnership.</span></h3><p>Every stage has a purpose, every decision has a reason, and every step keeps your business goals in view.</p><a href="/contact" className="how-text-link">Start a conversation <span>↗</span></a></div>
        <StrategyArtwork/>
      </div>
      <div className="how-detailed-label"><span>THE FOUR STAGES</span><i/></div>
      <div className="how-timeline how-timeline-detailed"><RevealStages detailed/></div>
    </div>
  </section>;
}
