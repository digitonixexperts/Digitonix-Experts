import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "../components/SiteHeader";
export const metadata: Metadata = {
 title: "Blog | Digital Marketing, Web Design & Branding Insights | Digitonix Experts",
 description: "Explore practical insights on web design, logo design, SEO, branding, and digital growth from Digitonix Experts.",
 alternates: { canonical: "/blog" },
};
const posts = [
 { category: "WEB DESIGN", title: "Best Web Design Agency in the US", excerpt: "What growing businesses should look for in a web design partner, from user experience and responsive design to SEO-ready development.", date: "December 6, 2026", read: "8 MIN READ", href: "/blog/best-web-design-agency-in-us", image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1000&q=85", alt: "Laptop displaying a modern web development workspace" },
 { category: "LOGO DESIGN", title: "Best Logo Design Agency in the US", excerpt: "How to choose a creative partner, shape a recognizable identity, and get a logo system your business can use everywhere.", date: "December 6, 2026", read: "7 MIN READ", href: "/blog/best-logo-design-agency-in-us", image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=1000&q=85", alt: "Graphic design workspace with colorful brand identity materials" },
 { category: "SEO", title: "Best SEO Agency in the US", excerpt: "A practical guide to choosing an SEO partner, understanding sustainable search optimization, and measuring meaningful growth.", date: "December 6, 2026", read: "6 MIN READ", href: "/blog/best-seo-agency-in-us", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=85", alt: "Analytics dashboard and digital marketing performance charts" }
];
export default function BlogPage() {
 return <main className="dx-blog-page dx-blog-index">
  <div className="announcement"><span className="status-dot" /> DIGITAL PARTNERS FOR AMBITIOUS BUSINESSES <span className="announcement-right">SERVING CLIENTS ACROSS THE UNITED STATES</span></div>
  <SiteHeader />
  <section className="dx-blog-listing"><div className="container">
   <div className="eyebrow"><span className="eyebrow-line" /> THE DIGITONIX JOURNAL</div>
   <div className="dx-blog-listing-head"><div><h1>Ideas for your <span>next digital move.</span></h1><p>Insights on web design, branding, SEO, and building a stronger digital presence.</p></div><span className="dx-blog-listing-count">LATEST INSIGHTS · 03 ARTICLES</span></div>
   <div className="dx-blog-card-grid">{posts.map(post=><article className="dx-blog-card" key={post.href}>
    <Link href={post.href} className="dx-blog-card-image"><img src={post.image} alt={post.alt} /><span className="dx-blog-card-category">{post.category}</span></Link>
    <div className="dx-blog-card-content"><div className="dx-blog-card-meta"><span>▣ Published: {post.date}</span><span>{post.read}</span></div><h2><Link href={post.href}>{post.title}</Link></h2><p>{post.excerpt}</p><Link className="dx-blog-card-link" href={post.href}>Read Article <span>↗</span></Link></div>
   </article>)}</div>
  </div></section>
  <footer className="site-footer"><div className="container footer-main"><div><p className="footer-tagline">Digital solutions that move<br/>your business forward.</p></div><div className="footer-links"><span>EXPLORE</span><Link href="/">Home</Link><Link href="/about">About Us</Link><Link href="/services">Services</Link><Link href="/contact">Contact Us</Link><Link href="/privacy-policy">Privacy Policy</Link></div><div className="footer-contact"><span>HAVE A PROJECT?</span><Link href="/contact">Let’s talk ↗</Link><small>Serving ambitious businesses across the United States.</small></div></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} Digitonix Experts. All rights reserved.</span><span>BUILT WITH INTENTION. <b>DX.</b></span><Link href="/privacy-policy">PRIVACY POLICY</Link><Link href="#top">BACK TO TOP ↑</Link></div></footer>
 </main>;
}