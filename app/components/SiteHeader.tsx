"use client";

import { useRef, useState } from "react";
import Link from "next/link";

const serviceGroups = [
  { title: "Logo Design", slug: "logo-design", children: [] },
  { title: "Web Design", slug: "web-design", children: [] },
  { title: "CMS Development", slug: "cms-development", children: [
    ["Ecommerce Development","ecommerce-development"],["WordPress Development","wordpress-development"],["Shopify Development","shopify-development"],["Wix Development","wix-development"],["Squarespace Development","squarespace-development"],["Website Redesign","website-redesign"],["Website Maintenance","website-maintenance"],["Webflow Development","webflow-development"]
  ]},
  { title: "Digital Marketing", slug: "digital-marketing", children: [
    ["SEO","seo"],["Google Ads / PPC","google-ads"],["Social Media Marketing","social-media-marketing"],["Social Media Management","social-media-management"]
  ]},
  { title: "Custom Development", slug: "custom-development", children: [
    ["Frontend Development","frontend-development"],["Backend Development","backend-development"],["AI Integration","ai-integration"],["MERN Stack Development","mern-stack-development"],["LAMP Stack Development","lamp-stack-development"]
  ]},
  { title: "App Development", slug: "app-development", children: [
    ["Mobile App Development","mobile-app-development"],["Web App Development","web-app-development"]
  ]},
  { title: "Hosting & Domain Services", slug: "hosting-domain-services", children: [
    ["Domain Registration","domain-registration"],["Domain Transfer","domain-transfer"],["Managed Web Hosting","managed-web-hosting"],["Website Migration","website-migration"],["VPS & Dedicated Servers","vps-dedicated-servers"],["Email Hosting","email-hosting"],["SSL Certificates","ssl-certificates"],["Server Management","server-management"],["DevOps Services","devops-services"]
  ] },
  { title: "Brand Identity", slug: "brand-identity", children: [
    ["Brand Identity","brand-identity"],["Branding","branding"],["Brand Strategy","brand-strategy"],["Brand Voice","brand-voice"]
  ]},
  { title: "Content Writing", slug: "content-writing", children: [
    ["Website Content","website-content"],["Blog Writing","blog-writing"]
  ] },
  { title: "Grant Writing", slug: "grant-writing", children: [] },
  { title: "eBook Writing", slug: "ebook-writing", children: [
    ["eBook Ghostwriting","ebook-writing"],["Editing & Proofreading","ebook-writing"],["eBook Formatting","ebook-writing"],["eBook Cover Design","ebook-writing"],["Amazon KDP Publishing","ebook-writing"]
  ] },
  { title: "Video Editing", slug: "video-editing", children: [] }
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [servicesOpen, setServicesOpen] = useState(false);
  const hoverCloseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const cancelHoverClose = () => {
    if (hoverCloseTimer.current) clearTimeout(hoverCloseTimer.current);
    hoverCloseTimer.current = null;
  };
  const setCategoryFromPointer = (slug: string | null, element?: HTMLElement) => {
    if (!slug) { setActiveCategory(null); return; }
    const leftSpace = element?.getBoundingClientRect().left ?? 0;
    setFlyoutSide(leftSpace >= 270 ? "left" : "right");
    setActiveCategory(slug);
  };
  const [flyoutSide, setFlyoutSide] = useState<"left" | "right">("left");
  const scheduleHoverClose = () => {
    cancelHoverClose();
    hoverCloseTimer.current = setTimeout(() => setActiveCategory(null), 220);
  };
  const close = () => { cancelHoverClose(); setMenuOpen(false); setActiveCategory(null); setServicesOpen(false); };
  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <Link className="brand" href="/" aria-label="Digitonix Experts home" onClick={close}>
          <img className="brand-logo" src="/digitonix-logo.svg" alt="Digitonix Experts" />
        </Link>
        <button className="menu-toggle" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen}>
          <span></span><span></span><span></span>
        </button>
        <nav className={menuOpen ? "nav-links nav-open" : "nav-links"} aria-label="Main navigation">
          <Link href="/" onClick={close}>Home</Link>
          <Link href="/about" onClick={close}>About Us</Link>
          <div className="nav-dropdown">
            <button className="nav-dropdown-trigger" type="button" aria-haspopup="true" aria-expanded={servicesOpen} onClick={() => { setServicesOpen(!servicesOpen); setActiveCategory(null); }}>Services <span aria-hidden="true">⌄</span></button>
            <div className={servicesOpen ? "nav-dropdown-menu dropdown-open" : "nav-dropdown-menu"}>
              {serviceGroups.map((group, index) => <div className={"service-menu-group" + (activeCategory === group.slug ? " category-active" : "")} key={group.slug} onMouseEnter={(event) => { cancelHoverClose(); setCategoryFromPointer(group.children.length ? group.slug : null, event.currentTarget); }} onMouseLeave={scheduleHoverClose} onFocus={(event) => { if (group.children.length) setCategoryFromPointer(group.slug, event.currentTarget); }} data-flyout-side={activeCategory === group.slug ? flyoutSide : undefined}>
                <Link className="service-category-link" href={"/services/" + group.slug} onClick={close}><span>{group.title}</span></Link>
                {group.children.length > 0 && <button className="service-category-toggle" type="button" aria-label={(activeCategory === group.slug ? "Hide " : "Show ") + group.title + " services"} aria-controls={"service-submenu-" + group.slug} aria-expanded={activeCategory === group.slug} onClick={(event) => { event.preventDefault(); event.stopPropagation(); if (activeCategory === group.slug) setActiveCategory(null); else setCategoryFromPointer(group.slug, event.currentTarget.closest(".service-menu-group") as HTMLElement); }}>›</button>}
                {group.children.length > 0 && (
                  <div id={"service-submenu-" + group.slug} className="service-submenu" aria-label={group.title + " services"} onMouseEnter={(event) => { cancelHoverClose(); setCategoryFromPointer(group.slug, event.currentTarget.closest(".service-menu-group") as HTMLElement); }} onMouseLeave={scheduleHoverClose}>
                    <div className="service-flyout-heading"><span>{group.title}</span><button className="service-flyout-back" type="button" onClick={() => setActiveCategory(null)}>‹ Back</button></div>
                    {group.children.map(([title, slug], childIndex) => (
                      <Link href={"/services/" + slug} onClick={close} key={group.slug + "-" + childIndex}>
                        <span>{title}</span><span aria-hidden="true">↗</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>)}
            </div>
          </div>
          <Link href="/packages" onClick={close}>Packages</Link>
          <Link href="/portfolio" onClick={close}>Portfolio</Link>
          <Link href="/blog" onClick={close}>Blog</Link>
          <Link className="mobile-contact-link" href="/contact" onClick={close}>Contact Us</Link>
        </nav>
        <Link className="button button-dark nav-cta" href="/contact">Contact Us <span aria-hidden="true">↗</span></Link>
      </div>
    </header>
  );
}
