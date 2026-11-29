"use client";

import SiteHeader from "../components/SiteHeader";

const websiteWork = [
  { name: "Fitness & Wellness", type: "WEBSITE DESIGN", image: "/portfolio/gymcare-fitness.png", description: "Clean, conversion-focused layouts for fitness brands and membership experiences." },
  { name: "E-commerce Experiences", type: "ONLINE STORES", image: "/portfolio/bloomingdales-ecommerce.jpg.PNG", description: "Product-led storefronts designed to make browsing simple and shopping seamless." },
  { name: "Jewellery & Lifestyle", type: "BRAND WEBSITES", image: "/portfolio/brighton-jewellery.jpg.PNG", description: "Elegant digital storefront concepts with thoughtful visual storytelling." }
];

const logoWork = [
  { name: "Olivia Store", note: "Custom mascot logo and playful retail brand identity", image: "/portfolio/olivia-store-logo.png.png" },
  { name: "TykeTech", note: "Modern technology brand identity and logo design", image: "/portfolio/tyketech-logo.svg" },
  { name: "Schumacher", note: "Premium jewelry logo with elegant botanical line art and refined typography", image: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%201200%201200%22%3E%3Crect%20width%3D%221200%22%20height%3D%221200%22%20fill%3D%22%2335564f%22%2F%3E%3Cg%20fill%3D%22none%22%20stroke%3D%22%23f3b75f%22%20stroke-width%3D%225%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M600%20260%20C540%20180%20500%20230%20535%20300%20C450%20260%20430%20310%20515%20345%20C430%20365%20465%20425%20550%20390%20C520%20470%20585%20485%20610%20405%20C650%20475%20710%20445%20670%20375%20C755%20390%20770%20330%20690%20320%20C735%20250%20680%20215%20635%20290%20C635%20205%20580%20190%20600%20260Z%22%2F%3E%3Cpath%20d%3D%22M600%20305%20C555%20275%20535%20320%20575%20350%20C540%20385%20585%20420%20615%20380%20C655%20410%20690%20370%20650%20345%20C675%20300%20625%20275%20600%20305Z%22%2F%3E%3Cpath%20d%3D%22M510%20390%20C470%20430%20490%20500%20535%20535%20C565%20560%20550%20610%20520%20655%20C490%20700%20505%20760%20560%20800%20M675%20390%20C730%20440%20705%20505%20675%20540%20C645%20575%20660%20625%20700%20665%20C735%20705%20725%20760%20680%20800%22%2F%3E%3Cpath%20d%3D%22M520%20465%20C470%20465%20455%20510%20480%20545%20C450%20585%20475%20620%20520%20615%20M680%20465%20C730%20465%20745%20510%20720%20545%20C750%20585%20725%20620%20680%20615%22%2F%3E%3C%2Fg%3E%3Ctext%20x%3D%22600%22%20y%3D%22875%22%20text-anchor%3D%22middle%22%20fill%3D%22%23f8f3e8%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%2292%22%20letter-spacing%3D%2215%22%3ESCHUMACHER%3C%2Ftext%3E%3Ctext%20x%3D%22600%22%20y%3D%22955%22%20text-anchor%3D%22middle%22%20fill%3D%22%23f8f3e8%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%2228%22%20letter-spacing%3D%229%22%3EPREMIUM%20JEWELRY%3C%2Ftext%3E%3C%2Fsvg%3E" }
];



function SectionHeading({ number, eyebrow, title, accent, text }: { number: string; eyebrow: string; title: string; accent: string; text: string }) {
  return (
    <div className="pf-heading">
      <div className="pf-heading-left">
        {number ? <span className="pf-number">{number}</span> : null}
        <div><div className="pf-eyebrow">{eyebrow}</div><h2>{title} <span>{accent}</span></h2></div>
      </div>
      <p>{text}</p>
    </div>
  );
}

export default function Page() {
  return (
    <main className="pf-page">
      <SiteHeader />
      <section className="pf-hero">
        <div className="pf-hero-glow" />
        <div className="pf-wrap pf-hero-inner">
          <div className="pf-kicker"><i /> THE DIGITONIX EXPERTS PORTFOLIO</div>
          <h1>Ideas into impact.<br /><span>Work that moves brands.</span></h1>
          <p>A look at the creative thinking, digital experiences and growth-focused work we bring together for ambitious businesses.</p>
          <div className="pf-hero-links"><a href="#websites">Explore our work <b>↓</b></a><span>DESIGN · DEVELOPMENT · DIGITAL GROWTH</span></div>
          <div className="pf-hero-stamp"><img src="/digitonix-logo.svg" alt="Digitonix Experts" /></div>
        </div>
      </section>


      <section className="pf-section pf-section-tint" id="logos">
        <div className="pf-wrap">
          <SectionHeading number="" eyebrow="MAKE IT RECOGNIZABLE" title="Logo Design &" accent="Brand Identity" text="Memorable visual identities built with purpose—from the first logo concept to a consistent look across every touchpoint." />
          <div className="pf-logo-grid">
            {logoWork.map((item, index) => <article className="pf-work-card pf-logo-card" key={item.name}>
              <div className="pf-card-meta"><span>LOGO & BRANDING</span><b>0{index + 1}</b></div>
              <div className="pf-art pf-logo-art"><img src={item.image} alt={item.name + " portfolio visual"} loading="lazy" /></div>
              <div className="pf-card-copy"><div><h3>{item.name}</h3><p>{item.note}</p></div><span className="pf-arrow">↗</span></div>
            </article>)}
          </div>
        </div>
      </section>




      <section className="pf-section" id="websites">
        <div className="pf-wrap">
          <SectionHeading number="" eyebrow="DIGITAL EXPERIENCES" title="Website" accent="Design & Development" text="Responsive, user-friendly websites that bring a brand's story to life and make every visit feel effortless." />
          <div className="pf-web-grid">
            {websiteWork.map((item, index) => <article className="pf-work-card pf-web-card" key={item.name}>
              <div className="pf-card-meta"><span>{item.type}</span><b>0{index + 1}</b></div>
              <div className="pf-art"><img src={item.image} alt={item.name + " portfolio visual"} loading="lazy" /></div>
              <div className="pf-card-copy"><div><h3>{item.name}</h3><p>{item.description}</p></div></div>
            </article>)}
          </div>
        </div>
      </section>

      <section className="pf-cta"><div className="pf-wrap pf-cta-inner"><div><div className="pf-eyebrow">HAVE A PROJECT IN MIND?</div><h2>Let's make something<br /><span>worth remembering.</span></h2></div><a href="/#contact">Start a conversation <b>↗</b></a></div></section>
      <style jsx>{`
        .pf-page{--navy:#102b50;--blue:#087fe0;--pale:#f2f7fc;--ink:#172b43;color:var(--ink);background:#fff}
        .pf-wrap{width:min(1160px,calc(100% - 48px));margin:0 auto}
        .pf-hero{position:relative;overflow:hidden;background:linear-gradient(118deg,#071d38 0%,#0b315c 58%,#0c4b82 100%);color:#fff;padding:92px 0 76px}
        .pf-hero:after{content:"";position:absolute;width:560px;height:560px;border:1px solid #ffffff18;border-radius:50%;right:-110px;top:-190px;box-shadow:0 0 0 45px #ffffff08,0 0 0 95px #ffffff06}
        .pf-hero-glow{position:absolute;width:340px;height:340px;background:#087fe0;filter:blur(140px);opacity:.35;right:20%;bottom:-220px}
        .pf-hero-inner{position:relative;z-index:1}
        .pf-kicker,.pf-eyebrow{font-size:10px;letter-spacing:2px;font-weight:800}
        .pf-kicker{color:#b9dcff;display:flex;align-items:center;gap:10px}
        .pf-kicker i{width:7px;height:7px;border-radius:50%;background:#49b3ff;box-shadow:0 0 0 5px #49b3ff20}
        .pf-hero h1{font-size:clamp(43px,6.5vw,76px);line-height:1.02;letter-spacing:-3.5px;margin:25px 0 18px;font-weight:850}
        .pf-hero h1 span{color:#73bdff}
        .pf-hero-inner>p{max-width:610px;color:#d0dfef;font-size:15px;line-height:1.9;margin:0}
        .pf-hero-links{display:flex;align-items:center;gap:28px;margin-top:34px;flex-wrap:wrap}
        .pf-hero-links a{background:#087fe0;color:#fff;text-decoration:none;padding:13px 19px;border-radius:4px;font-size:12px;font-weight:750}
        .pf-hero-links a b{margin-left:18px}
        .pf-hero-links>span{font-size:9px;letter-spacing:1.5px;color:#b7cce1}
        .pf-hero-stamp{position:absolute;right:0;bottom:0;width:150px;height:75px;background:#fff;border-radius:7px 7px 0 0;display:grid;place-items:center;padding:12px}
        .pf-hero-stamp img{width:100%;max-height:52px;object-fit:contain}
        .pf-section{padding:88px 0;scroll-margin-top:85px}
        .pf-section-tint{background:#f4f8fd}
        .pf-heading{display:flex;justify-content:space-between;align-items:end;gap:45px;margin-bottom:34px}
        .pf-heading-left{display:flex;gap:17px;align-items:flex-start}
        .pf-number{font-size:12px;font-weight:800;color:var(--blue);border:1px solid #c7def2;padding:8px 9px;margin-top:3px}
        .pf-eyebrow{color:var(--blue);margin-bottom:12px}
        .pf-heading h2{font-size:clamp(29px,4vw,43px);line-height:1.1;letter-spacing:-1.7px;color:var(--navy);margin:0;font-weight:850}
        .pf-heading h2 span{color:var(--blue)}
        .pf-heading>p{max-width:390px;color:#718198;font-size:13px;line-height:1.9;margin:0 0 3px}
        .pf-web-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}
        .pf-logo-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}
        .pf-work-card{background:#fff;border:1px solid #e1eaf3;min-width:0;box-shadow:0 10px 28px #102b5008;transition:transform .25s ease,box-shadow .25s ease}
        .pf-work-card:hover{transform:translateY(-4px);box-shadow:0 18px 36px #102b5014}
        .pf-card-meta{height:42px;padding:0 15px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #e8eef5;color:#7b8da3;font-size:8px;font-weight:800;letter-spacing:1.3px}
        .pf-card-meta b{color:var(--blue);font-size:10px}
        .pf-art{height:220px;background:#eaf3fc;overflow:hidden;display:flex;align-items:center;justify-content:center;padding:10px}
        .pf-art img{width:100%;height:100%;object-fit:contain;display:block}
        .pf-logo-art{height:260px;background:#eaf3fc}
        .pf-card-copy{padding:19px 18px 20px;display:flex;justify-content:space-between;align-items:flex-start;gap:10px}
        .pf-card-copy h3{font-size:16px;color:var(--navy);margin:0 0 7px;font-weight:800}
        .pf-card-copy p{font-size:11px;line-height:1.75;color:#718198;margin:0}
        .pf-arrow{flex:0 0 29px;height:29px;border:1px solid #d6e6f5;color:var(--blue);display:grid;place-items:center;border-radius:50%;font-size:14px}
        .pf-cta{background:#071d38;color:#fff;padding:65px 0}
        .pf-cta-inner{display:flex;justify-content:space-between;align-items:center;gap:30px}
        .pf-cta .pf-eyebrow{color:#82c4ff}
        .pf-cta h2{font-size:clamp(31px,4.5vw,48px);line-height:1.08;letter-spacing:-1.7px;margin:12px 0 0}
        .pf-cta h2 span{color:#73bdff}
        .pf-cta a{background:#087fe0;color:#fff;text-decoration:none;padding:16px 20px;border-radius:4px;font-size:12px;font-weight:750;white-space:nowrap}
        .pf-cta a b{margin-left:20px}
        @media(max-width:850px){.pf-heading{display:block}.pf-heading>p{margin:18px 0 0 45px;max-width:600px}.pf-web-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.pf-web-card:last-child{grid-column:span 2}.pf-art{height:210px}}
        @media(max-width:600px){.pf-wrap{width:min(100% - 32px,500px)}.pf-hero{padding:67px 0 62px}.pf-hero h1{font-size:43px;letter-spacing:-2px}.pf-hero-inner>p{font-size:13px}.pf-hero-stamp{position:relative;right:auto;bottom:auto;margin-top:30px;width:135px;height:65px}.pf-hero-links{gap:15px}.pf-hero-links>span{font-size:8px}.pf-section{padding:62px 0}.pf-heading-left{gap:11px}.pf-heading h2{font-size:31px;letter-spacing:-1.1px}.pf-heading>p{margin-left:39px;font-size:12px}.pf-web-grid,.pf-logo-grid{grid-template-columns:1fr;gap:14px}.pf-web-card:last-child{grid-column:auto}.pf-art{height:220px}.pf-logo-art{height:220px}.pf-cta{padding:52px 0}.pf-cta-inner{display:block}.pf-cta a{display:inline-block;margin-top:24px}}
      `}</style>
    </main>
  );
}
