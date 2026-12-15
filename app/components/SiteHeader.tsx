"use client";

import { useEffect, useRef, useState } from "react";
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
  const [floatingVisible, setFloatingVisible] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [servicesOpen, setServicesOpen] = useState(false);
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const scrollTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    let previousY = window.scrollY;
    const handleScroll = () => {
      const currentY = window.scrollY;
      if (currentY < 100) {
        setFloatingVisible(false);
        if (scrollTimer.current) clearTimeout(scrollTimer.current);
      } else if (currentY > previousY + 2) {
        setFloatingVisible(true);
        if (scrollTimer.current) clearTimeout(scrollTimer.current);
        scrollTimer.current = setTimeout(() => setFloatingVisible(false), 1500);
      } else if (currentY < previousY - 2) {
        setFloatingVisible(false);
        if (scrollTimer.current) clearTimeout(scrollTimer.current);
      }
      previousY = currentY;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (scrollTimer.current) clearTimeout(scrollTimer.current);
    };
  }, []);
  const cancelHoverClose = () => {
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
    hoverTimer.current = null;
  };
  const close = () => {
    cancelHoverClose();
    setMenuOpen(false);
    setActiveCategory(null);
    setServicesOpen(false);
  };
  return (
    <div className="site-header-slot">
    <header className={floatingVisible ? "site-header is-floating" : "site-header"}>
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
          <div className="nav-dropdown" onMouseEnter={cancelHoverClose} onMouseLeave={() => { cancelHoverClose(); hoverTimer.current = setTimeout(() => setActiveCategory(null), 160); }}>
            <button className="nav-dropdown-trigger" type="button" aria-haspopup="true" aria-expanded={servicesOpen} onClick={() => { setServicesOpen(!servicesOpen); setActiveCategory(null); }}>Services <span aria-hidden="true">⌄</span></button>
            <div className={servicesOpen ? "nav-dropdown-menu dropdown-open" : "nav-dropdown-menu"}>
              {serviceGroups.map((group) => <div className={"service-menu-group" + (activeCategory === group.slug ? " category-active" : "")} key={group.slug} onMouseEnter={() => { cancelHoverClose(); if (group.children.length) setActiveCategory(group.slug); }} onFocus={() => { if (group.children.length) setActiveCategory(group.slug); }}>
                <Link className="service-category-link" href={"/services/" + group.slug} onClick={close}><span>{group.title}</span></Link>
                {group.children.length > 0 && <button className="service-category-toggle" type="button" aria-label={(activeCategory === group.slug ? "Hide " : "Show ") + group.title + " services"} aria-controls={"service-submenu-" + group.slug} aria-expanded={activeCategory === group.slug} onClick={(event) => { event.preventDefault(); event.stopPropagation(); setActiveCategory(activeCategory === group.slug ? null : group.slug); }}>›</button>}
                {group.children.length > 0 && (
                  <div id={"service-submenu-" + group.slug} className="service-submenu" aria-label={group.title + " services"}>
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
    </div>
  );
}
