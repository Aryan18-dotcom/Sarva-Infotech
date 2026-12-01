import type { Metadata } from "next";
import Link from "next/link";
import { Arrow } from "@/components/arrow";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "Products",
  description: "Explore products being designed and developed by Sarva Infotech, including our restaurant point-of-sale system."
};

const capabilities = [
  ["01", "Order management", "Keep dine-in, takeaway and counter orders organised in one workflow."],
  ["02", "Billing & payments", "A clear billing flow designed to support fast, accurate counter operations."],
  ["03", "Menu management", "Manage menu items, categories, pricing and availability from one place."],
  ["04", "Kitchen workflow", "Help front-of-house and kitchen teams stay aligned as orders move forward."],
  ["05", "Reports & insights", "Understand daily sales and operational activity with useful summaries."],
  ["06", "Staff & roles", "Give team members access appropriate to the work they do."]
];

export default function ProductsPage() {
  return <>
    <section style={{ padding: "185px 0 90px", position: "relative", overflow: "hidden" }}>
      <div className="container">
        <Reveal><div className="eyebrow">PRODUCTS BY SARVA</div><h1 className="display" style={{ margin: "28px 0", maxWidth: 850 }}>Useful ideas,<br/><em style={{ color: "var(--clay)" }}>made tangible.</em></h1><p className="body-copy" style={{ maxWidth: 560 }}>We build focused digital products around real operational needs. Explore what we're working on and tell us where your business needs a better way.</p></Reveal>
        <div style={{ marginTop: 75, display: "grid", gridTemplateColumns: ".85fr 1.15fr", gap: 45, alignItems: "center" }}>
          <Reveal><div className="eyebrow">PRODUCT 001 · RESTAURANT TECHNOLOGY</div><h2 className="heading" style={{ margin: "22px 0" }}>Restaurant POS,<br/><em style={{ color: "var(--clay)" }}>with the whole shift in mind.</em></h2><p className="body-copy">A restaurant point-of-sale system concept designed to bring billing, orders, kitchen coordination and day-to-day operations into a more connected workspace.</p><div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 24 }}><a href="#enquire" className="pill-button">Get product details <Arrow /></a><a href="https://wa.me/917021358411?text=Hi%20Sarva%2C%20I%27d%20like%20to%20know%20more%20about%20your%20restaurant%20POS%20system." target="_blank" rel="noreferrer" className="text-link">Ask on WhatsApp <Arrow /></a></div></Reveal>
          <Reveal delay={150}><div className="card grid-lines" style={{ padding: 20, transform: "rotate(1deg)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: 9, borderBottom: "1px solid var(--line)" }}><div style={{ font: "500 24px var(--serif)" }}>Service overview</div><span style={{ font: "9px var(--mono)", color: "var(--clay)" }}>SARVA POS</span></div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 9, marginTop: 14 }}>{[["TODAY'S ORDERS","128"],["OPEN TABLES","08"],["PENDING BILLS","04"]].map(x=><div key={x[0]} style={{ background: "#f1ece3", borderRadius: 10, padding: 13 }}><div style={{ font: "8px var(--mono)", color: "var(--muted)" }}>{x[0]}</div><div style={{ font: "500 27px var(--serif)", marginTop: 8 }}>{x[1]}</div></div>)}</div>
            <div style={{ display: "grid", gridTemplateColumns: "1.1fr .9fr", gap: 10, marginTop: 10 }}>
              <div style={{ background: "#fffefa", border: "1px solid var(--line)", borderRadius: 10, padding: 14 }}><div style={{ font: "10px var(--mono)", color: "var(--muted)" }}>ORDER FLOW</div>{["New order","Preparing","Ready to serve","Completed"].map((x,i)=><div key={x} style={{ display: "flex", alignItems: "center", gap: 8, padding: "12px 0", borderBottom: "1px solid var(--line)", fontSize: 10 }}><span style={{ width: 7, height: 7, borderRadius: "50%", background: ["#b58b72","#d5b58e","#82947a","#9c9b91"][i] }}/>{x}<span style={{ marginLeft: "auto", color: "var(--muted)", font: "9px var(--mono)" }}>0{i+2}</span></div>)}</div>
              <div style={{ background: "#292824", color: "var(--paper)", borderRadius: 10, padding: 14, display: "flex", flexDirection: "column", justifyContent: "space-between" }}><div style={{ font: "9px var(--mono)", color: "#c49a80" }}>ONE CONNECTED FLOW</div><div style={{ font: "500 30px/.98 var(--serif)" }}>From counter to kitchen.</div><div style={{ fontSize: 9, color: "#c7bfb4", lineHeight: 1.7 }}>A clearer view of the work happening now.</div></div>
            </div>
            <div style={{ marginTop: 13, font: "8px var(--mono)", color: "var(--muted)", display: "flex", justifyContent: "space-between" }}><span>CONCEPTUAL PRODUCT PREVIEW</span><span>01 — 01</span></div>
          </div></Reveal>
        </div>
      </div>
    </section>
    <section style={{ padding: "90px 0", background: "#eae4d9" }}>
      <div className="container"><Reveal><div className="eyebrow">A CONNECTED WORKFLOW</div><h2 className="heading" style={{ maxWidth: 650, margin: "22px 0 45px" }}>The details that make a shift <em style={{ color: "var(--clay)" }}>run smoother.</em></h2></Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14 }}>{capabilities.map((c,i)=><Reveal key={c[0]} delay={i*70}><div className="card" style={{ padding: 23, height: "100%" }}><div style={{ color: "var(--clay)", font: "11px var(--mono)" }}>{c[0]} / CAPABILITY</div><h3 style={{ font: "500 28px var(--serif)", margin: "32px 0 10px" }}>{c[1]}</h3><p className="body-copy" style={{ fontSize: 11, margin: 0 }}>{c[2]}</p></div></Reveal>)}</div>
      </div>
      <style>{`@media(max-width:760px){section .container>div:last-child{grid-template-columns:1fr 1fr!important}}@media(max-width:500px){section .container>div:last-child{grid-template-columns:1fr!important}}`}</style>
    </section>
    <section id="enquire" style={{ padding: "100px 0" }}>
      <div className="container"><div className="card" style={{ padding: "clamp(25px,5vw,55px)", display: "grid", gridTemplateColumns: "1fr auto", gap: 35, alignItems: "center" }}>
        <div><div className="eyebrow">WANT TO KNOW MORE?</div><h2 className="heading" style={{ margin: "20px 0", maxWidth: 650 }}>Let's see if it fits the way your restaurant works.</h2><p className="body-copy" style={{ maxWidth: 550 }}>Tell us about your restaurant and what you'd like to improve. We'll share relevant product information and discuss whether the system is a good fit.</p></div>
        <div style={{ display: "grid", gap: 12 }}><Link href="/#contact" className="pill-button">Request a conversation <Arrow /></Link><a className="text-link" href="https://wa.me/917021358411?text=Hi%20Sarva%2C%20please%20share%20more%20details%20about%20your%20restaurant%20POS." target="_blank" rel="noreferrer">WhatsApp us <Arrow /></a></div>
      </div></div>
      <style>{`@media(max-width:700px){#enquire .card{grid-template-columns:1fr!important}}`}</style>
    </section>
  </>;
}
