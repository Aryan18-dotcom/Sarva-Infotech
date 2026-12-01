import Link from "next/link";
import { BrandMark } from "./brand-mark";
import { Arrow } from "./arrow";

export function SiteFooter() {
  return (
    <footer style={{ background: "#24231f", color: "var(--paper)", padding: "70px 0 25px" }}>
      <div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr 1fr", gap: 45, paddingBottom: 60 }}>
          <div>
            <BrandMark light />
            <p style={{ color: "#b8afa3", fontSize: 13, lineHeight: 1.9, maxWidth: 330, marginTop: 24 }}>Independent thinking. Thoughtful engineering. Digital products made to work beautifully in the real world.</p>
          </div>
          <div>
            <div className="eyebrow" style={{ color: "#b58b72" }}>EXPLORE</div>
            <div style={{ display: "grid", gap: 14, marginTop: 22, fontSize: 12, color: "#d7d0c6" }}>
              <Link href="/#services">Services</Link><Link href="/#work">Selected work</Link><Link href="/products">Products</Link><Link href="/#studio">Our studio</Link><Link href="/privacy">Privacy</Link>
            </div>
          </div>
          <div>
            <div className="eyebrow" style={{ color: "#b58b72" }}>GET IN TOUCH</div>
            <div style={{ display: "grid", gap: 14, marginTop: 22, fontSize: 12, color: "#d7d0c6" }}>
              <a href="mailto:aryanchheda18@gmail.com">aryanchheda18@gmail.com</a>
              <a href="https://wa.me/917021358411" target="_blank" rel="noreferrer">WhatsApp · +91 70213 58411 <Arrow /></a>
            </div>
          </div>
        </div>
        <div style={{ borderTop: "1px solid rgba(255,255,255,.13)", paddingTop: 20, display: "flex", justifyContent: "space-between", gap: 15, flexWrap: "wrap", color: "#9c958b", fontSize: 10 }}>
          <span>© {new Date().getFullYear()} Sarva Infotech. Made with intention by Aryan & Shivam.</span>
          <span>INDEPENDENT BY DESIGN · BUILT TO LAST</span>
        </div>
      </div>
      <style>{`@media(max-width:700px){footer .container>div:first-child{grid-template-columns:1fr!important;gap:35px!important}}`}</style>
    </footer>
  );
}
