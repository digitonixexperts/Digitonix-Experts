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
              <svg viewBox="0 0 620 360" className="dx-robot-svg" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A friendly silver robot seated on a wooden chair, typing on an Apple MacBook at a wooden desk">
                <defs>
                  <linearGradient id="dxWood" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#75472d"/><stop offset=".55" stopColor="#4b2c1c"/><stop offset="1" stopColor="#2b190f"/></linearGradient>
                  <linearGradient id="dxMetal" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff"/><stop offset=".48" stopColor="#dce5ec"/><stop offset="1" stopColor="#91a3b2"/></linearGradient>
                  <linearGradient id="dxVisor" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#183d5c"/><stop offset="1" stopColor="#071a2d"/></linearGradient>
                  <filter id="dxShadow" x="-30%" y="-30%" width="160%" height="170%"><feGaussianBlur stdDeviation="7"/></filter>
                </defs>
                <ellipse cx="322" cy="330" rx="250" ry="13" fill="#dfe5eb" opacity=".7" filter="url(#dxShadow)"/>
                {/*unmistakable wooden chair: tall back, seat, legs and crossbar*/}
                <g className="dx-chair">
                  <path d="M92 83 Q92 70 106 70 H203 Q218 70 218 85 V237 H92Z" fill="url(#dxWood)" stroke="#704426" strokeWidth="4"/>
                  <path d="M108 91 H202 V218 H108Z" fill="#9a653f" stroke="#d0a078" strokeWidth="3"/>
                  <path d="M116 106 H194 M116 135 H194 M116 164 H194 M116 193 H194" stroke="#d4a47a" strokeWidth="5" strokeLinecap="round" opacity=".72"/>
                  <path d="M103 235 L88 323 M207 235 L226 323" stroke="#75492b" strokeWidth="13" strokeLinecap="round"/>
                  <path d="M88 286 L221 286" stroke="#75492b" strokeWidth="9" strokeLinecap="round"/>
                  <path d="M85 323 H103 M216 323 H236" stroke="#75492b" strokeWidth="9" strokeLinecap="round"/>
                  <path d="M96 235 Q155 251 215 235 L215 251 Q155 268 96 251Z" fill="#87552f"/>
                </g>
                {/*robot seated naturally, facing the laptop on the right*/}
                <g className="dx-robot-body">
                  <path d="M183 206 Q195 187 228 187 H267 Q292 191 304 220 L292 267 H217 Q194 249 183 206Z" fill="url(#dxMetal)" stroke="#788c9c" strokeWidth="4"/>
                  <path d="M209 212 Q241 198 273 214" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity=".9"/>
                  <circle cx="248" cy="235" r="8" fill="#168cf0" opacity=".9"/>
                  <path d="M221 261 Q248 278 282 260" fill="none" stroke="#8397a7" strokeWidth="4" strokeLinecap="round"/>
                  {/*bent seated legs*/}
                  <path d="M222 263 Q247 274 272 284 L305 307" fill="none" stroke="#a9bac7" strokeWidth="25" strokeLinecap="round"/>
                  <circle cx="275" cy="286" r="14" fill="#dce5ec" stroke="#718697" strokeWidth="4"/>
                  <path d="M304 306 L345 307 L353 320 H297Z" fill="#34495c" stroke="#718697" strokeWidth="3" strokeLinejoin="round"/>
                  <path d="M197 257 Q188 280 171 298 L146 303" fill="none" stroke="#a9bac7" strokeWidth="22" strokeLinecap="round"/>
                  <circle cx="171" cy="298" r="12" fill="#dce5ec" stroke="#718697" strokeWidth="4"/>
                  <path d="M146 303 L121 313 L112 323 H164 L173 312Z" fill="#34495c"/>
                </g>
                {/*rounded, complete robot head in clear side profile*/}
                <g className="dx-robot-head">
                  <path d="M218 99 Q218 65 252 57 Q293 48 316 76 Q329 93 323 124 Q318 153 286 164 L249 158 Q219 148 218 119Z" fill="url(#dxMetal)" stroke="#718596" strokeWidth="4"/>
                  <path d="M237 92 Q270 70 310 91 L310 122 Q280 142 241 126Z" fill="url(#dxVisor)" stroke="#4d657a" strokeWidth="3"/>
                  <ellipse cx="284" cy="106" rx="13" ry="10" fill="#65ceff" className="dx-robot-eye"/>
                  <ellipse cx="287" cy="104" rx="4" ry="3" fill="#fff" opacity=".9"/>
                  <path d="M251 145 Q278 157 303 139" fill="none" stroke="#718596" strokeWidth="4" strokeLinecap="round"/>
                  <path d="M260 59 V43 H282 V60" fill="none" stroke="#718596" strokeWidth="5" strokeLinecap="round"/>
                  <circle cx="271" cy="39" r="8" fill="#168cf0" className="dx-robot-antenna"/>
                  <circle cx="220" cy="116" r="11" fill="#c4d1db" stroke="#718596" strokeWidth="3"/>
                </g>
                {/*solid wooden desk*/}
                <g className="dx-desk">
                  <path d="M348 197 H596 V219 H348Z" fill="url(#dxWood)" stroke="#704426" strokeWidth="3"/>
                  <path d="M359 219 L367 326 M577 219 L568 326" stroke="#75492b" strokeWidth="14" strokeLinecap="round"/>
                  <path d="M352 205 H592" stroke="#dfb184" strokeWidth="3" opacity=".8"/>
                  <path d="M368 326 H390 M545 326 H576" stroke="#75492b" strokeWidth="9" strokeLinecap="round"/>
                </g>
                {/* Open silver MacBook: polished outer lid and Apple mark face the viewer; screen stays open toward the robot. */}
                <g className="dx-macbook">
                  <path d="M428 80 Q428 72 437 72 H535 Q544 72 544 81 V193 H428Z" fill="url(#dxMetal)" stroke="#687d8e" strokeWidth="4"/>
                  <path d="M438 82 H534 V183 H438Z" fill="#c8d2da" opacity=".38"/>
                  <path d="M478 119 C473 111 462 114 463 124 C464 132 473 141 478 144 C483 141 492 132 493 124 C494 114 483 111 478 119Z" fill="#718596" opacity=".9"/>
                  <path d="M487 112 C490 107 494 106 498 106 C497 111 493 115 488 116Z" fill="#718596" opacity=".9"/>
                  <path d="M413 194 H555 L570 207 Q572 212 560 213 H402 Q391 212 396 207Z" fill="url(#dxMetal)" stroke="#687d8e" strokeWidth="3"/>
                  <path d="M463 201 H508" stroke="#718596" strokeWidth="2" strokeLinecap="round"/>
                  <path d="M420 198 H550" stroke="#7d8e9b" strokeWidth="1.5" opacity=".55"/>
                </g>
                              
                {/* Two articulated arms and two distinct hands typing on the keyboard. */}
                <g className="dx-arm-back">
                  <path d="M291 185 Q322 181 342 193 L395 197" fill="none" stroke="#aebdca" strokeWidth="19" strokeLinecap="round"/>
                  <circle cx="342" cy="193" r="12" fill="#dce5ec" stroke="#718697" strokeWidth="4"/>
                  <path d="M391 196 Q405 191 417 198 L429 201" fill="none" stroke="#b9c7d2" strokeWidth="13" strokeLinecap="round"/>
                  <g className="dx-hand-back">
                    <path d="M411 197 Q420 190 430 196 L434 201 Q430 206 419 205Z" fill="#dce5ec" stroke="#718697" strokeWidth="2.5"/>
                    <path className="dx-finger dx-finger-b1" d="M418 197 L420 190 Q422 187 424 190 L425 198" fill="none" stroke="#718697" strokeWidth="3.2" strokeLinecap="round"/>
                    <path className="dx-finger dx-finger-b2" d="M424 198 L428 191 Q431 189 432 193 L430 201" fill="none" stroke="#718697" strokeWidth="3.2" strokeLinecap="round"/>
                    <path d="M416 202 L411 205" stroke="#718697" strokeWidth="3" strokeLinecap="round"/>
                  </g>
                </g>
                <g className="dx-arm-front">
                  <path d="M237 183 Q268 180 294 193 L374 199" fill="none" stroke="#dce5ec" strokeWidth="21" strokeLinecap="round"/>
                  <circle cx="294" cy="193" r="13" fill="#eef3f7" stroke="#718697" strokeWidth="4"/>
                  <path d="M370 198 Q385 192 399 199 L415 203" fill="none" stroke="#cbd6df" strokeWidth="14" strokeLinecap="round"/>
                  <g className="dx-hand-front">
                    <path d="M398 199 Q409 193 420 199 L425 205 Q419 210 405 207Z" fill="#eef3f7" stroke="#718697" strokeWidth="2.5"/>
                    <path className="dx-finger dx-finger-f1" d="M405 199 L407 191 Q410 188 412 192 L412 201" fill="none" stroke="#718697" strokeWidth="3.2" strokeLinecap="round"/>
                    <path className="dx-finger dx-finger-f2" d="M412 200 L416 192 Q419 190 421 194 L418 204" fill="none" stroke="#718697" strokeWidth="3.2" strokeLinecap="round"/>
                    <path className="dx-finger dx-finger-f3" d="M402 204 L397 208" fill="none" stroke="#718697" strokeWidth="3" strokeLinecap="round"/>
                  </g>
                </g>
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
