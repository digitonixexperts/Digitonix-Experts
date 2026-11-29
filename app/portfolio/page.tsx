"use client";

import SiteHeader from "../components/SiteHeader";

const websiteWork = [
  { name: "Fitness & Wellness", type: "WEBSITE DESIGN", image: "data:image/jpeg;base64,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", description: "Gymcare fitness website featuring strength training, wellness, and class experiences." },
  { name: "E-commerce Experiences", type: "ONLINE STORES", image: "/portfolio/bloomingdales-ecommerce.jpg.PNG", description: "Product-led storefronts designed to make browsing simple and shopping seamless." },
  { name: "Jewellery & Lifestyle", type: "BRAND WEBSITES", image: "/portfolio/brighton-jewellery.jpg.PNG", description: "Elegant digital storefront concepts with thoughtful visual storytelling." }
];

const logoWork = [
  { name: "Olivia Store", note: "Custom mascot logo and playful retail brand identity", image: "/portfolio/olivia-store-logo.png.png" },
  { name: "TykeTech", note: "Modern technology brand identity and logo design", image: "/portfolio/tyketech-logo.svg" },
  { name: "Schumacher", note: "Premium jewelry logo with elegant botanical line art and refined typography", image: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%201200%201200%22%3E%3Crect%20width%3D%221200%22%20height%3D%221200%22%20fill%3D%22%2335564f%22%2F%3E%3Cg%20fill%3D%22none%22%20stroke%3D%22%23f3b75f%22%20stroke-width%3D%225%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M600%20260%20C540%20180%20500%20230%20535%20300%20C450%20260%20430%20310%20515%20345%20C430%20365%20465%20425%20550%20390%20C520%20470%20585%20485%20610%20405%20C650%20475%20710%20445%20670%20375%20C755%20390%20770%20330%20690%20320%20C735%20250%20680%20215%20635%20290%20C635%20205%20580%20190%20600%20260Z%22%2F%3E%3Cpath%20d%3D%22M600%20305%20C555%20275%20535%20320%20575%20350%20C540%20385%20585%20420%20615%20380%20C655%20410%20690%20370%20650%20345%20C675%20300%20625%20275%20600%20305Z%22%2F%3E%3Cpath%20d%3D%22M510%20390%20C470%20430%20490%20500%20535%20535%20C565%20560%20550%20610%20520%20655%20C490%20700%20505%20760%20560%20800%20M675%20390%20C730%20440%20705%20505%20675%20540%20C645%20575%20660%20625%20700%20665%20C735%20705%20725%20760%20680%20800%22%2F%3E%3Cpath%20d%3D%22M520%20465%20C470%20465%20455%20510%20480%20545%20C450%20585%20475%20620%20520%20615%20M680%20465%20C730%20465%20745%20510%20720%20545%20C750%20585%20725%20620%20680%20615%22%2F%3E%3C%2Fg%3E%3Ctext%20x%3D%22600%22%20y%3D%22875%22%20text-anchor%3D%22middle%22%20fill%3D%22%23f8f3e8%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%2292%22%20letter-spacing%3D%2215%22%3ESCHUMACHER%3C%2Ftext%3E%3Ctext%20x%3D%22600%22%20y%3D%22955%22%20text-anchor%3D%22middle%22%20fill%3D%22%23f8f3e8%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%2228%22%20letter-spacing%3D%229%22%3EPREMIUM%20JEWELRY%3C%2Ftext%3E%3C%2Fsvg%3E" }
];



const digitalMarketingWork = [
  { name: "SEO Results", type: "ORGANIC SEARCH PERFORMANCE", metrics: [["Total clicks", "1.49K"], ["Total impressions", "262K"], ["Average CTR", "0.6%"], ["Average position", "19.2"]], note: "Google Search Console performance report" },
  { name: "Meta Ads Results", type: "PAID SOCIAL PERFORMANCE", metrics: [["Reach", "3,376"], ["Impressions", "5,960"], ["Frequency", "1.77"], ["Amount spent", "$281.18"]], note: "Meta Ads campaign report" },
  { name: "PPC / Google Ads", type: "PAID SEARCH PERFORMANCE", metrics: [], note: "Google Ads report will be added here." }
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
              <div className="pf-card-copy"><div><h3>{item.name}</h3><p>{item.note}</p></div></div>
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

      <section className="pf-section pf-section-tint" id="digital-marketing">
        <div className="pf-wrap">
          <SectionHeading number="" eyebrow="GROWTH & PERFORMANCE" title="Digital" accent="Marketing Results" text="A look at campaign performance across organic search, paid social and paid search." />
          <div className="pf-marketing-grid">
            {digitalMarketingWork.map((item, index) => <article className="pf-work-card pf-marketing-card" key={item.name}>
              <div className="pf-card-meta"><span>{item.type}</span><b>0{index + 1}</b></div>
              <div className="pf-marketing-preview">
                {item.metrics.length ? <div className="pf-metrics-grid">{item.metrics.map(([label, value]) => <div className="pf-metric" key={label}><span>{label}</span><strong>{value}</strong></div>)}</div> : <div className="pf-ppc-placeholder"><strong>Google Ads Report</strong><span>Screenshot coming soon</span></div>}
              </div>
              <div className="pf-card-copy"><div><h3>{item.name}</h3><p>{item.note}</p></div></div>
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
        
        .pf-marketing-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}
        .pf-marketing-preview{min-height:220px;background:#eaf3fc;padding:18px;display:flex;align-items:center;justify-content:center}
        .pf-metrics-grid{width:100%;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
        .pf-metric{background:#fff;border:1px solid #dce8f4;padding:15px 13px;min-width:0}
        .pf-metric span{display:block;color:#718198;font-size:10px;line-height:1.4;margin-bottom:8px}
        .pf-metric strong{display:block;color:var(--navy);font-size:clamp(20px,2.3vw,28px);font-weight:850;letter-spacing:-.7px}
        .pf-ppc-placeholder{display:flex;flex-direction:column;align-items:center;gap:9px;color:var(--navy);text-align:center}
        .pf-ppc-placeholder strong{font-size:18px}
        .pf-ppc-placeholder span{font-size:11px;color:#718198}
        .pf-cta{background:#071d38;color:#fff;padding:65px 0}
        .pf-cta-inner{display:flex;justify-content:space-between;align-items:center;gap:30px}
        .pf-cta .pf-eyebrow{color:#82c4ff}
        .pf-cta h2{font-size:clamp(31px,4.5vw,48px);line-height:1.08;letter-spacing:-1.7px;margin:12px 0 0}
        .pf-cta h2 span{color:#73bdff}
        .pf-cta a{background:#087fe0;color:#fff;text-decoration:none;padding:16px 20px;border-radius:4px;font-size:12px;font-weight:750;white-space:nowrap}
        .pf-cta a b{margin-left:20px}
        @media(max-width:850px){.pf-heading{display:block}.pf-heading>p{margin:18px 0 0 45px;max-width:600px}.pf-web-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.pf-marketing-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.pf-web-card:last-child{grid-column:span 2}.pf-art{height:210px}}
        @media(max-width:600px){.pf-wrap{width:min(100% - 32px,500px)}.pf-hero{padding:67px 0 62px}.pf-hero h1{font-size:43px;letter-spacing:-2px}.pf-hero-inner>p{font-size:13px}.pf-hero-stamp{position:relative;right:auto;bottom:auto;margin-top:30px;width:135px;height:65px}.pf-hero-links{gap:15px}.pf-hero-links>span{font-size:8px}.pf-section{padding:62px 0}.pf-heading-left{gap:11px}.pf-heading h2{font-size:31px;letter-spacing:-1.1px}.pf-heading>p{margin-left:39px;font-size:12px}.pf-web-grid,.pf-logo-grid,.pf-marketing-grid{grid-template-columns:1fr;gap:14px}.pf-web-card:last-child{grid-column:auto}.pf-art{height:220px}.pf-logo-art{height:220px}.pf-cta{padding:52px 0}.pf-cta-inner{display:block}.pf-cta a{display:inline-block;margin-top:24px}}
      `}</style>
    </main>
  );
}
