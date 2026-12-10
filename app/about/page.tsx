import Link from "next/link";
import SiteHeader from "../components/SiteHeader";
import HowWeWork from "../components/HowWeWork";

export default function AboutPage() {
  return (
    <main className="inner-page" id="top">
      <div className="announcement"><span className="status-dot" /> DIGITAL PARTNERS FOR AMBITIOUS BUSINESSES <span className="announcement-right">SERVING CLIENTS ACROSS THE UNITED STATES</span></div>
      <SiteHeader />
      <section className="inner-hero about-page-hero">
        <div className="container inner-hero-grid">
          <div><div className="eyebrow"><span className="eyebrow-line" /> ABOUT DIGITONIX EXPERTS</div><h1>Digital expertise.<br/><span>Built around your ambition.</span></h1><p>We partner with ambitious businesses to turn complex digital challenges into clear strategies, confident brand experiences, and technology built for what comes next.</p>
            <div className="about-hero-detail">
              <p>Digitonix Experts is a digital solutions company focused on helping brands build a stronger presence, reach the right audience, and turn more opportunities into meaningful business growth. We bring creative thinking and technical expertise together, so your website, brand identity, online store, and marketing work as one connected experience.</p>
              <p>Our work is guided by a simple principle: digital investment should have a business purpose. We plan around your goals, focus on user experience and visibility, and make decisions with performance in mind. Whether you are launching a new business, improving an established brand, or looking to grow your online sales, we aim to create practical solutions that support long-term progress and a healthier return on your investment.</p>
              <p>We believe the best results come from understanding the details that make your business different. That means taking time to understand your customers, communicating clearly throughout the project, and building each solution around your priorities—not forcing your business into a one-size-fits-all template. From the first idea to launch and beyond, we want you to have a digital partner who thinks ahead, pays attention to the details, and stays focused on the bigger picture.</p>
              <div className="about-hero-points"><span><b>01</b> Strategy-led solutions</span><span><b>02</b> Growth & ROI focused</span><span><b>03</b> Built around your business</span></div>
            </div>
            <Link className="button button-blue" href="/contact">Let’s work together <span>↗</span></Link></div>
          <div className="inner-hero-image"><img src="/digitonix-office.webp" alt="Digitonix Experts office and collaborative workspace"/></div>
        </div>
      </section>
      <section className="about-why-section">
        <div className="container about-why-layout">
          <div className="about-why-copy">
            <div className="eyebrow"><span className="eyebrow-line"/> THE DIGITONIX DIFFERENCE</div>
            <h2>Why Choose <span>Digitonix Experts?</span></h2>
            <p className="about-why-intro">A digital partner that brings strategy, creativity, and technology together around the goals that matter to your business.</p>
            <div className="about-why-grid">
              <article><span className="about-why-number">01</span><div><h3>Business-first strategy</h3><p>We start with your goals and audience, then shape a practical digital plan around them.</p></div></article>
              <article><span className="about-why-number">02</span><div><h3>Creative meets technical</h3><p>Thoughtful design and reliable technology work together to create a stronger digital experience.</p></div></article>
              <article><span className="about-why-number">03</span><div><h3>Clear communication</h3><p>You stay informed with a collaborative process, clear milestones, and useful feedback.</p></div></article>
              <article><span className="about-why-number">04</span><div><h3>Built for lasting growth</h3><p>We focus on useful foundations that can support your business as it evolves.</p></div></article>
            </div>
          </div>
          <div className="about-why-visual" aria-label="Floating digital strategy and analytics illustration">
            <div className="about-why-orbit about-why-orbit-one"/>
            <div className="about-why-orbit about-why-orbit-two"/>
            <div className="about-why-core">
              <img className="about-why-core-logo" src="/icon.svg" alt="Digitonix Experts brand mark"/>
            
            </div>
            <div className="about-float-panel about-float-panel-chart">
              <span>PERFORMANCE OVERVIEW</span>
              <strong>Growth strategy</strong>
              <div className="about-float-bars"><i/><i/><i/><i/><i/><i/></div>
              <small>Strategy · Design · Technology</small>
            </div>
            <div className="about-float-panel about-float-panel-insight">
              <span className="about-float-icon">↗</span>
              <div><strong>Built around you</strong><small>Purposeful digital solutions</small></div>
            </div>
            <div className="about-why-bubble about-why-bubble-one"/>
            <div className="about-why-bubble about-why-bubble-two"/>
            <div className="about-why-bubble about-why-bubble-three"/>
            <div className="about-why-bubble about-why-bubble-four"/>
            <div className="about-float-dot about-float-dot-one"/>
            <div className="about-float-dot about-float-dot-two"/>
          </div>
        </div>
      </section>
      <section className="section inner-story"><div className="container inner-story-grid"><div className="inner-story-intro"><div><div className="eyebrow"><span className="eyebrow-line"/> WHO WE ARE</div><h2>A strategic partner for<br/><span>your next stage of growth.</span></h2></div>
            <div className="dx-robot-scene" role="img" aria-label="Animated robot coding at a wooden desk on a brown chair with a MacBook">
              <svg viewBox="0 0 620 360" className="dx-robot-svg" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="dxWood" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#a96c3e"/><stop offset="1" stopColor="#704324"/></linearGradient>
                  <linearGradient id="dxMetal" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#f8fdff"/><stop offset=".55" stopColor="#b9c9d7"/><stop offset="1" stopColor="#71869b"/></linearGradient>
                  <linearGradient id="dxBlue" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#64c5ff"/><stop offset="1" stopColor="#0879dc"/></linearGradient>
                  <filter id="dxShadow" x="-30%" y="-30%" width="160%" height="170%"><feGaussianBlur stdDeviation="8"/></filter>
                </defs>
                <ellipse cx="315" cy="326" rx="245" ry="15" fill="#dfe7ef" opacity=".55" filter="url(#dxShadow)"/>
                {/* wooden chair */}
                <g className="dx-chair">
                  <path d="M105 112 Q105 91 126 91 H207 Q226 91 226 112 V260 H105Z" fill="url(#dxWood)"/>
                  <path d="M119 116 H212 V244 H119Z" fill="#89542f"/>
                  <path d="M119 128 H212 M119 153 H212 M119 178 H212 M119 203 H212" stroke="#c18a5d" strokeWidth="5" opacity=".55"/>
                  <path d="M119 254 L105 318 M211 254 L227 318" stroke="#704324" strokeWidth="12" strokeLinecap="round"/>
                  <path d="M102 318 H230" stroke="#704324" strokeWidth="10" strokeLinecap="round"/>
                  <path d="M105 105 Q165 80 226 105" fill="none" stroke="#c18a5d" strokeWidth="5" opacity=".5"/>
                </g>
                {/* robot lower body */}
                <g className="dx-robot-body">
                  <path d="M196 234 Q211 213 247 218 L285 244 L279 272 L233 272 Q215 294 194 300 L176 286 L207 255Z" fill="#d8e3ec" stroke="#72879a" strokeWidth="3"/>
                  <path d="M228 267 L279 271 L310 302 L296 315 L257 294 L219 293Z" fill="url(#dxMetal)" stroke="#71869b" strokeWidth="3"/>
                  <path d="M295 306 L316 309 L322 320 L286 320Z" fill="#263c52"/>
                  <path d="M197 286 L177 310 L145 312" fill="none" stroke="#9aabba" strokeWidth="16" strokeLinecap="round"/>
                  <path d="M142 312 L129 320" stroke="#263c52" strokeWidth="10" strokeLinecap="round"/>
                  <path d="M233 222 Q248 201 276 210 L296 239 L269 260 L228 249Z" fill="url(#dxMetal)" stroke="#71869b" strokeWidth="3"/>
                  <path d="M245 222 L270 232" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".8"/>
                </g>
                {/* robot head */}
                <g className="dx-robot-head">
                  <path d="M232 108 Q232 70 272 65 L306 72 Q328 82 325 115 L320 145 Q315 166 286 169 L255 161 Q234 151 232 128Z" fill="url(#dxMetal)" stroke="#71869b" strokeWidth="3"/>
                  <path d="M249 102 Q277 83 310 101 L308 130 Q282 145 252 128Z" fill="#122c48"/>
                  <ellipse cx="277" cy="115" rx="7" ry="8" fill="#55c4ff" className="dx-robot-eye"/>
                  <ellipse cx="301" cy="114" rx="5" ry="6" fill="#55c4ff" className="dx-robot-eye"/>
                  <path d="M261 146 Q282 155 304 141" fill="none" stroke="#6a849b" strokeWidth="3" strokeLinecap="round"/>
                  <path d="M270 67 L270 52 L292 52 L292 70" fill="none" stroke="#71869b" strokeWidth="5" strokeLinecap="round"/>
                  <circle cx="281" cy="48" r="7" fill="#168cf0" className="dx-robot-antenna"/>
                  <path d="M233 116 L219 116" stroke="#71869b" strokeWidth="8" strokeLinecap="round"/>
                  <path d="M324 115 L337 115" stroke="#71869b" strokeWidth="8" strokeLinecap="round"/>
                </g>
                {/* robot arms typing */}
                <g className="dx-robot-arm dx-arm-back">
                  <path d="M285 190 Q320 199 338 226 L370 236" fill="none" stroke="#a9bac9" strokeWidth="19" strokeLinecap="round"/>
                  <circle cx="338" cy="226" r="11" fill="#dce7ef" stroke="#71869b" strokeWidth="3"/>
                  <path d="M370 236 L394 242" stroke="#a9bac9" strokeWidth="13" strokeLinecap="round"/>
                  <path d="M391 240 L405 234 M391 244 L407 245" stroke="#71869b" strokeWidth="4" strokeLinecap="round"/>
                </g>
                <g className="dx-robot-arm dx-arm-front">
                  <path d="M245 190 Q278 196 306 222 L352 241" fill="none" stroke="#d9e4ec" strokeWidth="21" strokeLinecap="round"/>
                  <circle cx="306" cy="222" r="12" fill="#edf5fa" stroke="#71869b" strokeWidth="3"/>
                  <path d="M350 241 L386 245" stroke="#c4d2de" strokeWidth="14" strokeLinecap="round"/>
                  <path d="M383 243 L397 237 M383 247 L399 250" stroke="#71869b" strokeWidth="4" strokeLinecap="round"/>
                </g>
                {/* desk */}
                <g className="dx-desk">
                  <path d="M345 210 H590 V230 H345Z" fill="url(#dxWood)"/>
                  <path d="M365 230 L374 322 M565 230 L554 322" stroke="#704324" strokeWidth="13" strokeLinecap="round"/>
                  <path d="M355 219 H584" stroke="#d39a68" strokeWidth="3" opacity=".7"/>
                </g>
                {/* MacBook */}
                <g className="dx-macbook">
                  <path d="M419 111 Q419 104 427 104 H524 Q532 104 532 112 V207 H419Z" fill="#9eafbd" stroke="#667b8d" strokeWidth="3"/>
                  <path d="M426 112 H525 V197 H426Z" fill="#102944"/>
                  <path d="M436 124 H476 M436 135 H491 M436 146 H465 M436 157 H488 M436 168 H458" stroke="#58bdff" strokeWidth="3" strokeLinecap="round" className="dx-code-line"/>
                  <path d="M484 124 H510 M472 146 H512 M466 168 H505" stroke="#7ce0c3" strokeWidth="3" strokeLinecap="round" className="dx-code-line dx-code-line-two"/>
                  <path d="M404 208 H548 L564 220 Q565 224 557 225 H393 Q385 224 390 219Z" fill="url(#dxMetal)" stroke="#71869b" strokeWidth="2"/>
                  <path d="M448 214 H504" stroke="#71869b" strokeWidth="2" strokeLinecap="round"/>
                  <path d="M474 153 C466 144 454 153 474 168 C494 153 482 144 474 153Z" fill="#dbe6ef" opacity=".9"/>
                </g>
                <g className="dx-floating-code"><rect x="354" y="65" width="54" height="34" rx="8" fill="#eff8ff" stroke="#c9e6fb"/><path d="M368 77 L362 82 L368 87 M380 77 L386 82 L380 87 M393 77 L388 87" fill="none" stroke="#168cf0" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></g>
              </svg>
            </div>
          </div><div><p className="inner-lede">At Digitonix Experts, we believe great digital work starts with understanding the business behind the brief. Your website, brand, and marketing should work together to communicate value, earn trust, and make it easier for the right customers to take action.</p><p>We unite website development, WordPress and Shopify solutions, SEO, digital marketing, graphic design, branding, and app development in one connected service offering. Instead of treating each deliverable as a separate task, we look at the bigger picture: your audience, your positioning, your customer journey, and the outcomes your business needs. From the first discovery conversation to design, development, launch, and ongoing improvement, our focus is on clear communication, considered execution, and work that has a reason behind it. We aim to make the process collaborative and straightforward—so you understand what is being built, why it matters, and how each decision supports your goals.</p></div></div></section>
      <HowWeWork variant="about" />
      <section className="about-purpose-section">
        <div className="container about-purpose-grid">
          <article className="about-purpose-card about-purpose-dark"><span className="about-kicker">OUR MISSION</span><h2>Make digital growth feel clear, achievable, and purposeful.</h2><p>Our mission is to help businesses communicate their value and compete confidently through thoughtful digital strategy, dependable execution, and experiences designed around the people they serve.</p></article>
          <article className="about-purpose-card about-purpose-light"><span className="about-kicker">OUR VISION</span><h2>A digital presence that opens the next opportunity.</h2><p>We want every business we work with to have the clarity, tools, and confidence to keep moving forward—online and beyond.</p></article>
        </div>
      </section>
      <section className="about-capabilities-section">
        <div className="container">
          <div className="about-section-heading"><div><div className="eyebrow"><span className="eyebrow-line"/> WHAT WE BRING TO THE TABLE</div><h2>Connected expertise.<br/><span>One clear direction.</span></h2></div><p>From the first impression to the final conversion, we help bring the important parts of your digital presence together.</p></div>
          <div className="about-capabilities-grid">
            <article><b>01</b><h3>Website Development</h3><p>Professional, responsive websites shaped around your brand, audience, and business objectives.</p></article>
            <article><b>02</b><h3>WordPress Solutions</h3><p>Flexible WordPress websites that are easy to manage, built with care, and ready to evolve.</p></article>
            <article><b>03</b><h3>Shopify & E-commerce</h3><p>Store experiences designed to present products clearly and make shopping feel simple.</p></article>
            <article><b>04</b><h3>Search Engine Optimization</h3><p>Practical SEO foundations that help improve discoverability and connect with relevant search intent.</p></article>
            <article><b>05</b><h3>Digital Marketing</h3><p>Campaign planning and digital communication that keep your message focused and consistent.</p></article>
            <article><b>06</b><h3>Graphic Design</h3><p>Purposeful visual assets that make your brand easier to recognize and remember.</p></article>
            <article><b>07</b><h3>Branding</h3><p>Brand identity and messaging that express what makes your business distinct.</p></article>
            <article><b>08</b><h3>App Development</h3><p>Digital product experiences planned around usability, functionality, and real user needs.</p></article>
          </div>
        </div>
      </section>
      <section className="inner-values"><div className="container"><div className="eyebrow eyebrow-light"><span className="eyebrow-line"/> WHAT GUIDES US</div><h2>A better digital outcome starts with<br/><em>a better partnership.</em></h2><div className="inner-values-grid"><article><b>01</b><h3>Listen first</h3><p>We ask thoughtful questions, understand your market, and get clear on the people you need to reach.</p></article><article><b>02</b><h3>Think clearly</h3><p>We turn insights into a focused plan, then align design and technology with real business priorities.</p></article><article><b>03</b><h3>Build together</h3><p>We value transparent updates, useful feedback, and a process that keeps you involved at every stage.</p></article></div></div></section>
      <section className="inner-cta"><div className="container inner-cta-row"><div><div className="eyebrow"><span className="eyebrow-line"/> READY TO GET STARTED?</div><h2>Let’s make something<br/><span>that moves you forward.</span></h2></div><Link className="button button-blue" href="/contact">Tell us about your project ↗</Link></div></section>
</main>
  );
}
