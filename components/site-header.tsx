"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { BrandMark } from "./brand-mark";
import { Arrow } from "./arrow";

const links = [{ href: "/#services", label: "Services" }, { href: "/#work", label: "Selected work" }, { href: "/products", label: "Products" }, { href: "/#studio", label: "Studio" }];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header style={{ position: "fixed", zIndex: 50, top: 0, left: 0, right: 0, padding: scrolled ? "10px 0" : "18px 0", transition: "all .3s ease", background: scrolled ? "rgba(245,241,233,.88)" : "rgba(245,241,233,.18)", backdropFilter: scrolled ? "blur(18px)" : "none", borderBottom: scrolled ? "1px solid var(--line)" : "1px solid transparent" }}>
      <div className="container" style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <Link href="/" aria-label="Sarva Infotech home"><BrandMark /></Link>
        <nav className="desktop-nav" aria-label="Main navigation" style={{ display: "flex", alignItems: "center", gap: 32 }}>
          {links.map(link => <Link key={link.href} href={link.href} style={{ fontSize: 11, color: "var(--muted)", fontWeight: 700, transition: "color .2s" }}>{link.label}</Link>)}
          <Link href="/#contact" className="pill-button" style={{ padding: "12px 18px" }}>Start a conversation <Arrow /></Link>
        </nav>
        <button className="mobile-menu" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} style={{ border: "1px solid var(--line)", background: "var(--white)", width: 44, height: 44, borderRadius: 50 }}>
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d={open ? "M6 6l12 12M18 6 6 18" : "M4 7h16M4 12h16M4 17h16"} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
        </button>
      </div>
      {open && <nav className="mobile-menu container" aria-label="Mobile navigation" style={{ display: "grid", gap: 0, background: "var(--white)", border: "1px solid var(--line)", borderRadius: 18, padding: 12, marginTop: 12, boxShadow: "var(--shadow)" }}>
        {links.map(link => <Link key={link.href} href={link.href} onClick={() => setOpen(false)} style={{ padding: 15, borderBottom: "1px solid var(--line)", fontSize: 13 }}>{link.label}</Link>)}
        <Link href="/#contact" onClick={() => setOpen(false)} className="pill-button" style={{ margin: 10 }}>Start a conversation <Arrow /></Link>
      </nav>}
    </header>
  );
}
