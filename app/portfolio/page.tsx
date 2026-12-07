"use client";

import { useState } from "react";
import SiteHeader from "../components/SiteHeader";

const websiteWork = [
  { name: "E-commerce Website", type: "E-COMMERCE DESIGN", image: "https://drive.google.com/thumbnail?id=1gcQwFb7tcRp7pDb-2b7wXe682EIWsz7w&sz=w2000", description: "A clean multi-store shopping experience with clear product discovery and a streamlined storefront layout." },
  { name: "Jewellery Website", type: "JEWELLERY & LUXURY", image: "https://drive.google.com/thumbnail?id=1Z4mXhX09byFSfDfDthUVLwBQRvdyq46W&sz=w2000", description: "An elegant luxury jewellery experience with editorial product presentation and refined visual storytelling." },
  { name: "Fitness Website", type: "FITNESS & WELLNESS", image: "https://drive.google.com/thumbnail?id=1Ig9ySiOQvPNN8gqCyRBPO897Sezwa-n3&sz=w2000", description: "A vibrant fitness storefront showcasing activewear, equipment, featured products and wellness essentials." }
];

const logoWork = [
  { name: "Olivia Store", note: "Custom mascot logo and playful retail brand identity", image: "/portfolio/olivia-store-logo.png.png" },
  { name: "TykeTech", note: "Modern technology brand identity and logo design", image: "/portfolio/tyketech-logo.svg" },
  { name: "Schumacher", note: "Premium jewelry logo with elegant botanical line art and refined typography", image: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%201200%201200%22%3E%3Crect%20width%3D%221200%22%20height%3D%221200%22%20fill%3D%22%2335564f%22%2F%3E%3Cg%20fill%3D%22none%22%20stroke%3D%22%23f3b75f%22%20stroke-width%3D%225%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M600%20260%20C540%20180%20500%20230%20535%20300%20C450%20260%20430%20310%20515%20345%20C430%20365%20465%20425%20550%20390%20C520%20470%20585%20485%20610%20405%20C650%20475%20710%20445%20670%20375%20C755%20390%20770%20330%20690%20320%20C735%20250%20680%20215%20635%20290%20C635%20205%20580%20190%20600%20260Z%22%2F%3E%3Cpath%20d%3D%22M600%20305%20C555%20275%20535%20320%20575%20350%20C540%20385%20585%20420%20615%20380%20C655%20410%20690%20370%20650%20345%20C675%20300%20625%20275%20600%20305Z%22%2F%3E%3Cpath%20d%3D%22M510%20390%20C470%20430%20490%20500%20535%20535%20C565%20560%20550%20610%20520%20655%20C490%20700%20505%20760%20560%20800%20M675%20390%20C730%20440%20705%20505%20675%20540%20C645%20575%20660%20625%20700%20665%20C735%20705%20725%20760%20680%20800%22%2F%3E%3Cpath%20d%3D%22M520%20465%20C470%20465%20455%20510%20480%20545%20C450%20585%20475%20620%20520%20615%20M680%20465%20C730%20465%20745%20510%20720%20545%20C750%20585%20725%20620%20680%20615%22%2F%3E%3C%2Fg%3E%3Ctext%20x%3D%22600%22%20y%3D%22875%22%20text-anchor%3D%22middle%22%20fill%3D%22%23f8f3e8%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%2292%22%20letter-spacing%3D%2215%22%3ESCHUMACHER%3C%2Ftext%3E%3Ctext%20x%3D%22600%22%20y%3D%22955%22%20text-anchor%3D%22middle%22%20fill%3D%22%23f8f3e8%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%2228%22%20letter-spacing%3D%229%22%3EPREMIUM%20JEWELRY%3C%2Ftext%3E%3C%2Fsvg%3E" }
];



const digitalMarketingWork = [
  { name: "SEO Results", type: "ORGANIC SEARCH PERFORMANCE", image: "data:image/webp;base64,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", note: "Google Search Console performance report" },
  { name: "Meta Ads Results", type: "PAID SOCIAL PERFORMANCE", image: "data:image/webp;base64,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", note: "Meta Ads campaign report" },
  { name: "PPC / Google Ads", type: "PAID SEARCH PERFORMANCE", image: "/portfolio/google-ads-week-1-1024x476.webp", note: "Google Ads campaign performance report" }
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
  const [preview, setPreview] = useState<{ src: string; title: string } | null>(null);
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
          
        </div>
      </section>

      <nav className="pf-category-nav pf-wrap" aria-label="Portfolio categories">
        <a href="#websites">Website Design <span>↗</span></a>
        <a href="#logos">Logo Design <span>↗</span></a>
        <a href="#digital-marketing">Digital Marketing <span>↗</span></a>
      </nav>

      <section className="pf-section pf-section-tint" id="logos">
        <div className="pf-wrap">
          <SectionHeading number="" eyebrow="MAKE IT RECOGNIZABLE" title="Logo Design &" accent="Brand Identity" text="Memorable visual identities built with purpose—from the first logo concept to a consistent look across every touchpoint." />
          <div className="pf-logo-grid">
            {logoWork.map((item, index) => <article className="pf-work-card pf-logo-card" key={item.name}>
              <div className="pf-card-meta"><span>LOGO & BRANDING</span><b>0{index + 1}</b></div>
              <button type="button" className="pf-art pf-logo-art pf-preview-trigger" onClick={() => setPreview({ src: item.image, title: item.name })} aria-label={"View " + item.name + " logo in full size"}><img src={item.image} alt={item.name + " portfolio visual"} loading="lazy" /><span className="pf-view-label">View full image <b>↗</b></span></button>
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
              <button type="button" className="pf-art pf-preview-trigger" onClick={() => setPreview({ src: item.image, title: item.name })} aria-label={"View " + item.name + " website screenshot in full size"}><img src={item.image} alt={item.name + " portfolio visual"} loading="lazy" /><span className="pf-view-label">View full website <b>↗</b></span></button>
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
                {item.image ? <button type="button" className="pf-report-trigger" onClick={() => setPreview({ src: item.image, title: item.name })} aria-label={"View " + item.name + " report in full size"}><img className="pf-report-image" src={item.image} alt={item.name + " original report screenshot"} /><span className="pf-view-label">View HD report <b>↗</b></span></button> : <div className="pf-ppc-placeholder"><strong>Google Ads Report</strong><span>Screenshot coming soon</span></div>}
              </div>
              <div className="pf-card-copy"><div><h3>{item.name}</h3><p>{item.note}</p></div></div>
            </article>)}
          </div>
        </div>
      </section>

      {preview && <div className="pf-lightbox" role="dialog" aria-modal="true" aria-label={preview.title + " full-size preview"} onClick={() => setPreview(null)}>
        <button type="button" className="pf-lightbox-close" onClick={() => setPreview(null)} aria-label="Close full-size preview">×</button>
        <div className="pf-lightbox-content" onClick={(event) => event.stopPropagation()}>
          <div className="pf-lightbox-title">{preview.title}</div>
          <img src={preview.src} alt={preview.title + " full-size portfolio preview"} />
        </div>
      </div>}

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
        
        
        .pf-category-nav{display:flex;gap:12px;flex-wrap:wrap;padding-top:28px;padding-bottom:0}
        .pf-category-nav a{display:inline-flex;align-items:center;gap:18px;padding:12px 17px;border:1px solid #dce7f2;background:#fff;color:#17365b;font-size:11px;font-weight:800;transition:background .2s ease,color .2s ease,border-color .2s ease,transform .2s ease}
        .pf-category-nav a span{color:var(--blue);font-size:15px}
        .pf-category-nav a:hover{background:#087fe0;color:#fff;border-color:#087fe0;transform:translateY(-3px)}
        .pf-category-nav a:hover span{color:#fff}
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
        .pf-art{height:220px;background:#eaf3fc;overflow:hidden;display:flex;align-items:center;justify-content:center;padding:10px;position:relative}
        .pf-art img{width:100%;height:100%;object-fit:contain;display:block;transition:transform .55s cubic-bezier(.2,.75,.25,1),filter .35s ease}\n        .pf-web-card{--pf-shot-window:276px}\n        .pf-web-card .pf-art{display:block;position:relative;height:var(--pf-shot-window);padding:0;overflow:hidden;background:#eaf3fc}\n        .pf-web-card .pf-art img{position:absolute;top:0;left:0;display:block;width:100%;max-width:none;height:auto;min-height:0;object-fit:initial;object-position:top;transform:translate3d(0,0,0);transition:transform 9s linear;will-change:transform}\n        .pf-web-card:hover .pf-art img,.pf-web-card .pf-art:focus-visible img{transform:translate3d(0,calc(-100% + var(--pf-shot-window)),0)}\n        .pf-web-card .pf-art:after{content:"";position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 0 1px #102b5008}
        .pf-preview-trigger{position:relative;width:100%;border:0;cursor:zoom-in;text-align:inherit}
        .pf-preview-trigger:hover img{filter:saturate(1.08)}\n        .pf-logo-card .pf-preview-trigger:hover img{transform:scale(1.055)}\n        .pf-web-card:hover .pf-art img{transform:translateY(calc(-100% + 220px));}
        .pf-view-label{position:absolute;right:13px;bottom:13px;display:flex;align-items:center;gap:15px;padding:10px 13px;background:#071d38ed;color:#fff;font-size:9px;font-weight:800;letter-spacing:.4px;opacity:0;transform:translateY(7px);transition:opacity .25s ease,transform .25s ease;pointer-events:none}
        .pf-view-label b{font-size:14px;color:#73bdff}
        .pf-work-card:hover .pf-view-label,.pf-preview-trigger:focus-visible .pf-view-label,.pf-report-trigger:focus-visible .pf-view-label{opacity:1;transform:translateY(0)}
        .pf-logo-art{height:260px;background:#eaf3fc}
        .pf-card-copy{padding:19px 18px 20px;display:flex;justify-content:space-between;align-items:flex-start;gap:10px}
        .pf-card-copy h3{font-size:16px;color:var(--navy);margin:0 0 7px;font-weight:800}
        .pf-card-copy p{font-size:11px;line-height:1.75;color:#718198;margin:0}
        
        .pf-marketing-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}
        .pf-marketing-preview{width:100%;min-height:260px;background:#eaf3fc;padding:14px;display:flex;align-items:center;justify-content:center;overflow:hidden}
        .pf-report-trigger{position:relative;display:block;width:100%;border:0;padding:0;background:#fff;cursor:zoom-in}
        .pf-marketing-preview .pf-report-image{display:block;flex:0 1 auto;width:100%;max-width:100%;height:auto;max-height:260px;object-fit:contain;object-position:center;background:#fff;visibility:visible;opacity:1;transition:transform .45s ease}
        .pf-report-trigger:hover .pf-report-image{transform:scale(1.035)}
        .pf-lightbox{position:fixed;inset:0;z-index:10000;background:#020b18ed;display:flex;align-items:center;justify-content:center;padding:35px}
        .pf-lightbox-content{width:min(1200px,94vw);height:min(88vh,900px);display:flex;flex-direction:column;gap:12px}
        .pf-lightbox-title{color:#fff;font-size:13px;font-weight:800;letter-spacing:.6px}
        .pf-lightbox-content img{width:100%;height:100%;min-height:0;object-fit:contain;background:#071d38}
        .pf-lightbox-close{position:absolute;top:18px;right:22px;width:44px;height:44px;border:1px solid #ffffff70;border-radius:50%;background:#ffffff12;color:#fff;font-size:30px;line-height:1;cursor:pointer}
        .pf-lightbox-close:hover{background:#087fe0;border-color:#087fe0}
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
        @media(max-width:900px){.pf-case-card{grid-template-columns:1fr}.pf-case-visual{min-height:480px}.pf-case-details{padding:30px 25px}}
        @media(max-width:850px){.pf-heading{display:block}.pf-heading>p{margin:18px 0 0 45px;max-width:600px}.pf-web-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.pf-marketing-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.pf-web-card:last-child{grid-column:span 2}.pf-art{height:210px}}
        @media(max-width:600px){.pf-web-card{--pf-shot-window:235px}.pf-case-visual{min-height:410px;padding:20px}.pf-case-brand{margin-top:42px}.pf-case-products{left:6%;bottom:35px;gap:8px}.pf-case-bottle{width:59px;height:128px}.pf-case-jar{width:88px;height:75px}.pf-case-device{right:3%;top:175px;width:58%;height:205px}.pf-case-caption{font-size:8px;right:12px;max-width:48%;text-align:right}.pf-case-details{padding:25px 19px}.pf-case-meta{font-size:7px}.pf-wrap{width:min(100% - 32px,500px)}.pf-category-nav{padding-top:20px;gap:8px}.pf-category-nav a{flex:1;justify-content:space-between;padding:11px 10px;font-size:10px;gap:7px}.pf-lightbox{padding:16px}.pf-lightbox-content{width:100%;height:86vh}.pf-lightbox-close{top:8px;right:8px;width:38px;height:38px}.pf-hero{padding:67px 0 62px}.pf-hero h1{font-size:43px;letter-spacing:-2px}.pf-hero-inner>p{font-size:13px}.pf-hero-links{gap:15px}.pf-hero-links>span{font-size:8px}.pf-section{padding:62px 0}.pf-heading-left{gap:11px}.pf-heading h2{font-size:31px;letter-spacing:-1.1px}.pf-heading>p{margin-left:39px;font-size:12px}.pf-web-grid,.pf-logo-grid,.pf-marketing-grid{grid-template-columns:1fr;gap:14px}.pf-web-card:last-child{grid-column:auto}.pf-art{height:220px}.pf-logo-art{height:220px}.pf-cta{padding:52px 0}.pf-cta-inner{display:block}.pf-cta a{display:inline-block;margin-top:24px}}
      `}</style>
    </main>
  );
}
