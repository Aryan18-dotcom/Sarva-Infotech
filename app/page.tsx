"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Arrow } from "@/components/arrow";
import { Reveal } from "@/components/reveal";
import { ContactForm } from "@/components/contact-form";

const services = [
  { no: "01", title: "Custom software", desc: "Purpose-built systems that fit the way your business actually operates — from internal tools to complex business workflows.", tags: ["Business systems", "ERP & CRM", "Automation"] },
  { no: "02", title: "SaaS applications", desc: "Thoughtfully architected digital products, built for real users, evolving needs and long-term growth.", tags: ["Product engineering", "Dashboards", "Integrations"] },
  { no: "03", title: "Websites & platforms", desc: "Fast, considered digital experiences that make your business easier to understand, trust and engage with.", tags: ["Web applications", "Business websites", "UI engineering"] }
];

function ProductVisual() {
  const [tab, setTab] = useState("Overview");
  return <div className="card" style={{ padding: 15, transform: "rotate(1.4deg)", background: "#fffefa", maxWidth: 510, width: "100%" }}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "6px 5px 15px", borderBottom: "1px solid var(--line)" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}><div style={{ width: 26, height: 26, borderRadius: 8, background: "var(--ink)", color: "var(--paper)", display: "grid", placeItems: "center", font: "16px var(--serif)" }}>S</div><span style={{ fontSize: 10, fontWeight: 800, letterSpacing: ".08em" }}>SARVA / PRODUCT STUDIO</span></div>
      <span style={{ font: "9px var(--mono)", color: "var(--muted)" }}>LIVE PREVIEW</span>
    </div>
    <div style={{ display: "flex", gap: 5, padding: "14px 0" }}>
      {["Overview", "Orders", "Reports"].map(item => <button key={item} onClick={() => setTab(item)} style={{ border: 0, borderRadius: 20, padding: "7px 11px", background: tab === item ? "var(--ink)" : "var(--paper-2)", color: tab === item ? "white" : "var(--muted)", fontSize: 9 }}>{item}</button>)}
    </div>
    <div style={{ display: "grid", gridTemplateColumns: "1.3fr .7fr", gap: 10 }}>
      <div style={{ background: "#f4f0e8", borderRadius: 12, padding: 14 }}>
        <div style={{ font: "9px var(--mono)", color: "var(--muted)" }}>{tab.toUpperCase()} / THIS MONTH</div>
        <div style={{ font: "500 32px var(--serif)", marginTop: 7 }}>{tab === "Orders" ? "1,284" : tab === "Reports" ? "₹4.8L" : "₹2,48,650"}</div>
        <div style={{ color: "#6c8a70", fontSize: 8, marginTop: 4 }}>↗ A clearer view of your business</div>
        <div style={{ height: 66, display: "flex", alignItems: "end", gap: 5, marginTop: 15 }}>
          {[35, 48, 40, 63, 53, 77, 60, 88, 70, 96, 76, 100].map((v, i) => <div key={i} style={{ flex: 1, height: `${v}%`, borderRadius: "4px 4px 0 0", background: i === 9 ? "var(--clay)" : "#d9cabb" }} />)}
        </div>
      </div>
      <div style={{ background: "#292824", color: "var(--paper)", borderRadius: 12, padding: 13, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
        <span style={{ font: "8px var(--mono)", color: "#c6ad9b" }}>BUILT AROUND YOU</span>
        <div style={{ font: "500 25px/.95 var(--serif)" }}>Less friction. More focus.</div>
        <span style={{ fontSize: 8, color: "#c6c0b6" }}>Thoughtful software, by Sarva.</span>
      </div>
    </div>
    <div style={{ display: "flex", justifyContent: "space-between", padding: "13px 3px 2px", color: "var(--muted)", font: "8px var(--mono)" }}><span>DESIGNED WITH INTENTION</span><span>01 / 03</span></div>
  </div>;
}

export default function HomePage() {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const [year] = useState(new Date().getFullYear());
  useEffect(() => {
    document.documentElement.style.setProperty("--scroll-progress", "0");
    const update = () => document.documentElement.style.setProperty("--scroll-progress", `${window.scrollY / Math.max(1, document.body.scrollHeight - window.innerHeight)}`);
    window.addEventListener("scroll", update, { passive: true }); update();
    return () => window.removeEventListener("scroll", update);
  }, []);
  return <>
    <motion.div style={{ scaleX: lineScale, transformOrigin: "0 50%", position: "fixed", zIndex: 80, top: 0, left: 0, right: 0, height: 2, background: "var(--clay)" }} />
    <section style={{ minHeight: "820px", padding: "190px 0 100px", position: "relative", overflow: "hidden" }}>
      <div className="container" style={{ position: "relative", zIndex: 2 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1.08fr .92fr", gap: 50, alignItems: "center" }}>
          <div>
            <Reveal><div className="eyebrow">INDEPENDENT SOFTWARE STUDIO · EST. 2026</div></Reveal>
            <Reveal delay={100}><h1 className="display" style={{ margin: "28px 0 25px", maxWidth: 700 }}>Technology,<br/><em style={{ color: "var(--clay)", fontWeight: 400 }}>thoughtfully</em><br/>crafted.</h1></Reveal>
            <Reveal delay={200}><p className="body-copy" style={{ maxWidth: 470, marginBottom: 30 }}>We are Aryan and Shivam. We design and build custom software, SaaS products and digital experiences that solve real business problems — with care in every detail.</p></Reveal>
            <Reveal delay={300}><div style={{ display: "flex", alignItems: "center", gap: 24, flexWrap: "wrap" }}><a className="pill-button" href="#contact">Tell us what you're building <Arrow /></a><a className="text-link" href="#work">Explore our work <Arrow /></a></div></Reveal>
            <Reveal delay={400}><div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 58 }}><div style={{ display: "flex" }}>{["A", "S"].map((x, i) => <div key={x} style={{ width: 35, height: 35, borderRadius: "50%", background: i ? "#d9cabb" : "#a77c65", color: "white", display: "grid", placeItems: "center", border: "2px solid var(--paper)", marginLeft: i ? -9 : 0, font: "17px var(--serif)" }}>{x}</div>)}</div><div style={{ fontSize: 10, lineHeight: 1.6, color: "var(--muted)" }}><strong style={{ color: "var(--ink)" }}>Two developers. Direct collaboration.</strong><br/>The people you meet are the people who build.</div></div></Reveal>
          </div>
          <motion.div className="hero-orb" initial={reduceMotion ? false : { opacity: 0, y: 35, rotate: 2 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ duration: 1, delay: .25, ease: [.2,.7,.2,1] }} style={{ position: "relative", display: "flex", justifyContent: "center", padding: "35px 0" }}>
            <div style={{ position: "absolute", width: "95%", aspectRatio: "1", borderRadius: "50%", background: "radial-gradient(circle, rgba(217,202,187,.72), rgba(217,202,187,0) 68%)", filter: "blur(6px)" }} />
            <div style={{ position: "absolute", top: "4%", right: "8%", width: 90, height: 90, borderRadius: "50%", border: "1px solid rgba(167,124,101,.3)" }} />
            <div style={{ position: "absolute", bottom: "4%", left: "4%", width: 140, height: 140, borderRadius: "50%", border: "1px solid rgba(167,124,101,.2)" }} />
            <div style={{ position: "relative", zIndex: 1, width: "100%" }}><ProductVisual /></div>
            <div style={{ position: "absolute", zIndex: 2, right: -2, bottom: 5, background: "var(--white)", border: "1px solid var(--line)", borderRadius: 14, padding: "12px 16px", boxShadow: "var(--shadow)", fontSize: 9, color: "var(--muted)" }}>BUILT WITH PURPOSE <span style={{ color: "var(--clay)" }}>✳</span></div>
          </motion.div>
        </div>
      </div>
      <div style={{ position: "absolute", right: "-4%", top: "13%", width: 400, height: 400, borderRadius: "50%", border: "1px solid rgba(167,124,101,.12)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", left: "4%", bottom: 30, font: "9px var(--mono)", color: "#a79c8e", letterSpacing: ".12em", writingMode: "vertical-rl" }}>SCROLL TO EXPLORE ↓</div>
      <style>{`@media(max-width:850px){section:first-of-type{min-height:auto!important;padding:145px 0 75px!important}section:first-of-type .container>div{grid-template-columns:1fr!important;gap:20px!important}section:first-of-type .hero-orb{max-width:560px;margin:auto}}`}</style>
    </section>

    <div style={{ overflow: "hidden", borderBlock: "1px solid var(--line)", padding: "17px 0", background: "rgba(255,255,255,.24)" }}>
      <div className="marquee" aria-hidden="true">{Array.from({ length: 2 }).map((_, i) => <div key={i} style={{ display: "flex", gap: 38, alignItems: "center", paddingRight: 38, color: "#8e8579", font: "10px var(--mono)", letterSpacing: ".13em" }}>{["CUSTOM SOFTWARE", "SAAS APPLICATIONS", "WEB EXPERIENCES", "BUSINESS AUTOMATION", "PRODUCT ENGINEERING", "CUSTOM SOFTWARE", "SAAS APPLICATIONS", "WEB EXPERIENCES"].map((x, j) => <span key={j} style={{ display: "inline-flex", alignItems: "center", gap: 38, whiteSpace: "nowrap" }}>{x}<span style={{ color: "var(--clay)", fontSize: 14 }}>✳</span></span>)}</div>)}</div>
    </div>

    <section className="section" id="services">
      <div className="container">
        <Reveal><div className="eyebrow">WHAT WE DO</div><div style={{ display: "grid", gridTemplateColumns: "1fr .7fr", gap: 50, alignItems: "end", marginTop: 22 }}><h2 className="heading" style={{ margin: 0 }}>Good software begins with <em style={{ color: "var(--clay)" }}>understanding.</em></h2><p className="body-copy" style={{ margin: "0 0 8px" }}>We don't start with a technology stack. We start by understanding your business, your people and the problem worth solving.</p></div></Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16, marginTop: 55 }}>
          {services.map((s, i) => <Reveal key={s.no} delay={i * 100}><article className="card" style={{ padding: 26, minHeight: 315, height: "100%", display: "flex", flexDirection: "column", transition: "transform .35s, box-shadow .35s" }} onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-7px)"; e.currentTarget.style.boxShadow = "var(--shadow)"; }} onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = ""; }}>
            <div style={{ display: "flex", justifyContent: "space-between", color: "var(--clay)", font: "11px var(--mono)" }}><span>{s.no} / SERVICES</span><Arrow /></div>
            <h3 style={{ font: "500 34px/.98 var(--serif)", margin: "55px 0 14px" }}>{s.title}</h3>
            <p className="body-copy" style={{ fontSize: 12, lineHeight: 1.8, margin: 0 }}>{s.desc}</p>
            <div style={{ display: "flex", gap: 7, flexWrap: "wrap", marginTop: "auto", paddingTop: 26 }}>{s.tags.map(t => <span key={t} style={{ border: "1px solid var(--line)", borderRadius: 30, padding: "7px 9px", color: "var(--muted)", fontSize: 9 }}>{t}</span>)}</div>
          </article></Reveal>)}
        </div>
      </div>
      <style>{`@media(max-width:800px){#services .container>div:nth-child(2){grid-template-columns:1fr!important}#services .container>div:nth-child(3){grid-template-columns:1fr!important}}`}</style>
    </section>

    <section id="work" style={{ padding: "100px 0", background: "#eae4d9", position: "relative", overflow: "hidden" }}>
      <div className="container">
        <Reveal><div className="eyebrow">SELECTED DIRECTIONS</div><div style={{ display: "flex", justifyContent: "space-between", alignItems: "end", gap: 30, marginTop: 22 }}><h2 className="heading" style={{ margin: 0, maxWidth: 600 }}>Thoughtful work.<br/><em style={{ color: "var(--clay)" }}>Real-world purpose.</em></h2><p className="body-copy" style={{ maxWidth: 300, marginBottom: 5 }}>We build practical products and bespoke systems, shaped around the people who use them.</p></div></Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "1.15fr .85fr", gap: 18, marginTop: 50 }}>
          <Reveal><div style={{ minHeight: 420, borderRadius: 22, background: "#292824", color: "var(--paper)", padding: 28, position: "relative", overflow: "hidden" }}>
            <div style={{ font: "10px var(--mono)", color: "#c2a18d", letterSpacing: ".13em" }}>01 / BUSINESS SOFTWARE</div>
            <div style={{ font: "500 clamp(2.6rem,5vw,4.2rem)/.92 var(--serif)", maxWidth: 400, marginTop: 45 }}>Complex work,<br/><em style={{ color: "#c59b82" }}>made simpler.</em></div>
            <p style={{ color: "#c5beb3", maxWidth: 330, fontSize: 12, lineHeight: 1.8, marginTop: 20 }}>Custom platforms that bring everyday business operations into one considered workspace.</p>
            <div style={{ position: "absolute", right: -30, bottom: -65, width: 300, height: 300, borderRadius: "50%", border: "1px solid rgba(245,241,233,.24)", boxShadow: "0 0 0 35px rgba(245,241,233,.035),0 0 0 70px rgba(245,241,233,.025)" }} />
            <div style={{ position: "absolute", right: 35, bottom: 35, font: "italic 18px var(--serif)", color: "#c59b82" }}>Built around your business ↗</div>
          </div></Reveal>
          <Reveal delay={120}><div style={{ display: "flex", flexDirection: "column", gap: 18, height: "100%" }}>
            <div className="card" style={{ flex: 1, padding: 26, background: "#f8f5ef" }}><div className="eyebrow">02 / DIGITAL PRODUCTS</div><div style={{ font: "500 36px/.98 var(--serif)", marginTop: 48 }}>Ideas with room<br/>to grow.</div><p className="body-copy" style={{ fontSize: 12 }}>SaaS applications and platforms designed for changing needs.</p></div>
            <div className="card" style={{ flex: 1, padding: 26, background: "#d8c8b8" }}><div className="eyebrow">03 / DIGITAL PRESENCE</div><div style={{ font: "500 36px/.98 var(--serif)", marginTop: 35 }}>A clearer way<br/>to connect.</div><p className="body-copy" style={{ fontSize: 12 }}>Websites and experiences that turn attention into meaningful action.</p></div>
          </div></Reveal>
        </div>
        <div style={{ marginTop: 28, fontSize: 11, color: "var(--muted)" }}>A note on our work: We share project details as they are approved for public viewing. Ask us about relevant experience for your requirements.</div>
      </div>
      <style>{`@media(max-width:760px){#work .container>div:nth-child(2){display:grid!important;grid-template-columns:1fr!important}#work .container>div:nth-child(2)>div:first-child>div{min-height:370px!important}}`}</style>
    </section>

    <section className="section" style={{ paddingBottom: 80 }}>
      <div className="container">
        <div style={{ display: "grid", gridTemplateColumns: ".8fr 1.2fr", gap: 65, alignItems: "center" }}>
          <Reveal><div className="eyebrow">A PRODUCT BY SARVA</div><h2 className="heading" style={{ margin: "22px 0" }}>A better rhythm for <em style={{ color: "var(--clay)" }}>restaurant operations.</em></h2><p className="body-copy">Meet our restaurant POS system — a focused product direction for restaurants that want their daily operations to feel more connected, clear and manageable.</p><Link className="text-link" href="/products" style={{ marginTop: 22 }}>Explore the product <Arrow /></Link></Reveal>
          <Reveal delay={150}><div className="card grid-lines" style={{ padding: 28, minHeight: 350, position: "relative", overflow: "hidden" }}>
            <div style={{ display: "flex", justifyContent: "space-between", font: "10px var(--mono)", color: "var(--muted)" }}><span>SARVA / RESTAURANT POS</span><span>PRODUCT 001</span></div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 35 }}>
              {["Orders & billing", "Kitchen workflow", "Menu management", "Daily reporting"].map((t, i) => <div key={t} style={{ background: "rgba(255,254,250,.88)", border: "1px solid var(--line)", borderRadius: 14, padding: 17, minHeight: 95 }}><div style={{ color: "var(--clay)", font: "10px var(--mono)" }}>0{i+1}</div><div style={{ font: "500 21px var(--serif)", marginTop: 12 }}>{t}</div></div>)}
            </div>
            <div style={{ position: "absolute", right: -60, bottom: -110, width: 230, height: 230, borderRadius: "50%", background: "rgba(167,124,101,.12)", filter: "blur(4px)" }} />
          </div></Reveal>
        </div>
      </div>
      <style>{`@media(max-width:760px){.section> .container>div{grid-template-columns:1fr!important;gap:35px!important}}`}</style>
    </section>

    <section id="studio" style={{ padding: "100px 0", background: "#292824", color: "var(--paper)", position: "relative", overflow: "hidden" }}>
      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        <div style={{ display: "grid", gridTemplateColumns: ".9fr 1.1fr", gap: 70 }}>
          <Reveal><div className="eyebrow" style={{ color: "#c69d84" }}>THE PEOPLE BEHIND SARVA</div><h2 className="heading" style={{ margin: "25px 0" }}>Small by choice.<br/><em style={{ color: "#c69d84" }}>Personal by nature.</em></h2></Reveal>
          <Reveal delay={130}><p style={{ font: "500 clamp(1.5rem,2.6vw,2.2rem)/1.35 var(--serif)", color: "#eee6dc", margin: 0 }}>We're Aryan and Shivam — two developers who started Sarva to create thoughtful software without the layers between the idea and the people building it.</p><p style={{ color: "#aaa298", fontSize: 12, lineHeight: 2, maxWidth: 530, marginTop: 25 }}>When you work with us, you work directly with the developers responsible for your project. We listen, challenge assumptions when needed, make considered decisions and stay close to the details from first conversation to delivery.</p></Reveal>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 15, marginTop: 75 }}>
          {[{ n: "Aryan", r: "Co-founder · Software development", d: "Product thinking, full-stack engineering and turning operational problems into useful software." }, { n: "Shivam", r: "Co-founder · Software development", d: "Collaborative engineering, thoughtful execution and building dependable digital experiences." }].map((p, i) => <Reveal key={p.n} delay={i * 100}><div style={{ border: "1px solid rgba(255,255,255,.16)", borderRadius: 18, padding: 24, background: "rgba(255,255,255,.035)" }}><div style={{ display: "flex", alignItems: "center", gap: 14 }}><div style={{ width: 48, height: 48, borderRadius: "50%", display: "grid", placeItems: "center", background: i ? "#9c7864" : "#b58b72", color: "#fff", font: "24px var(--serif)" }}>{p.n[0]}</div><div><div style={{ font: "500 27px var(--serif)" }}>{p.n}</div><div style={{ fontSize: 9, color: "#b7a99a", marginTop: 3 }}>{p.r}</div></div></div><p style={{ color: "#bcb4aa", fontSize: 11, lineHeight: 1.8, margin: "20px 0 0" }}>{p.d}</p></div></Reveal>)}
        </div>
      </div>
      <div style={{ position: "absolute", right: "-10%", top: "-40%", width: 550, height: 550, borderRadius: "50%", border: "1px solid rgba(255,255,255,.08)", boxShadow: "0 0 0 55px rgba(255,255,255,.018),0 0 0 110px rgba(255,255,255,.012)" }} />
      <style>{`@media(max-width:760px){#studio .container>div:first-child{grid-template-columns:1fr!important;gap:25px!important}#studio .container>div:last-child{grid-template-columns:1fr!important}}`}</style>
    </section>

    <section className="section">
      <div className="container">
        <Reveal><div className="eyebrow">HOW WE WORK</div><h2 className="heading" style={{ margin: "22px 0 50px", maxWidth: 660 }}>A clear process.<br/><em style={{ color: "var(--clay)" }}>No unnecessary layers.</em></h2></Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14 }}>
          {[["01","Listen","We understand the business, the people and the problem before proposing a solution."],["02","Shape","We define scope, workflows and an approach that fits your goals and constraints."],["03","Build","We develop in focused iterations, share progress and refine with your feedback."],["04","Support","We prepare for launch and discuss the next steps to keep your product moving forward."]].map((p,i)=><Reveal key={p[0]} delay={i*90}><div style={{ borderTop: "1px solid var(--clay)", paddingTop: 19 }}><div style={{ font: "11px var(--mono)", color: "var(--clay)" }}>{p[0]} / 04</div><h3 style={{ font: "500 30px var(--serif)", margin: "22px 0 10px" }}>{p[1]}</h3><p className="body-copy" style={{ fontSize: 11, lineHeight: 1.8 }}>{p[2]}</p></div></Reveal>)}
        </div>
      </div>
      <style>{`@media(max-width:760px){.section .container>div:last-child{grid-template-columns:1fr 1fr!important}}@media(max-width:480px){.section .container>div:last-child{grid-template-columns:1fr!important}}`}</style>
    </section>

    <section id="contact" style={{ background: "#eae4d9", padding: "105px 0" }}>
      <div className="container">
        <div style={{ display: "grid", gridTemplateColumns: ".85fr 1.15fr", gap: 65 }}>
          <Reveal><div className="eyebrow">LET'S MAKE IT REAL</div><h2 className="heading" style={{ margin: "24px 0" }}>Have a problem worth <em style={{ color: "var(--clay)" }}>solving?</em></h2><p className="body-copy" style={{ maxWidth: 390 }}>Tell us what you're thinking. It doesn't need to be a perfect brief — a first conversation is a good place to begin.</p><div style={{ marginTop: 40, display: "grid", gap: 18 }}><a href="mailto:aryanchheda18@gmail.com" style={{ fontSize: 13, fontWeight: 700 }}>aryanchheda18@gmail.com <Arrow /></a><a href="https://wa.me/917021358411" target="_blank" rel="noreferrer" style={{ fontSize: 13, fontWeight: 700 }}>WhatsApp · +91 70213 58411 <Arrow /></a></div><div style={{ marginTop: 50, font: "italic 25px var(--serif)", color: "var(--clay-dark)" }}>Good things start with a conversation.</div></Reveal>
          <Reveal delay={120}><div className="card" style={{ padding: 30 }}><div style={{ font: "500 29px var(--serif)", marginBottom: 22 }}>Tell us about your project.</div><ContactForm /></div></Reveal>
        </div>
      </div>
      <style>{`@media(max-width:760px){#contact .container>div{grid-template-columns:1fr!important;gap:35px!important}}`}</style>
    </section>
    <div style={{ textAlign: "center", padding: "18px", color: "var(--muted)", font: "9px var(--mono)", letterSpacing: ".1em" }}>SARVA INFOTECH · {year} · TECHNOLOGY, THOUGHTFULLY CRAFTED</div>
  </>;
}
