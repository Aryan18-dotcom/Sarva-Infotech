import type { Metadata } from "next";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "Privacy",
  description: "How Sarva Infotech handles information submitted through its website."
};

export default function PrivacyPage() {
  return (
    <section style={{ padding: "180px 0 110px" }}>
      <div className="container" style={{ maxWidth: 820 }}>
        <Reveal>
          <div className="eyebrow">YOUR INFORMATION</div>
          <h1 className="display" style={{ margin: "25px 0 20px" }}>Privacy, <em style={{ color: "var(--clay)" }}>plainly.</em></h1>
          <p className="body-copy">This page explains how Sarva Infotech handles information you choose to share through this website.</p>
        </Reveal>
        <div style={{ display: "grid", gap: 28, marginTop: 55 }}>
          {[
            ["Information you submit", "If you use the contact form, we receive the name, email address, service category and project message you provide. If you contact us through WhatsApp or email, the information you send is handled by those services as well."],
            ["How we use it", "We use enquiry information to understand your request, respond to you and discuss a potential project. We do not sell enquiry details."],
            ["Service providers", "The contact form may use Resend to deliver email. Your message is transmitted to that service for delivery. WhatsApp and email providers process information under their own terms and privacy policies."],
            ["Retention and security", "We retain enquiry information for as long as reasonably needed to respond, manage a business relationship or meet applicable obligations. We use reasonable technical safeguards, but no internet transmission or storage system can be guaranteed completely secure."],
            ["Your choices", "You can ask us to correct or delete information you have shared, subject to any legal or legitimate record-keeping requirements. Contact us at aryanchheda18@gmail.com."],
            ["Updates", "We may update this notice as the website or our practices change. The current version will be published on this page."]
          ].map(([title, body]) => <div key={title} style={{ borderTop: "1px solid var(--line)", paddingTop: 20 }}><h2 style={{ font: "500 27px var(--serif)", margin: "0 0 9px" }}>{title}</h2><p className="body-copy" style={{ margin: 0, fontSize: 13 }}>{body}</p></div>)}
        </div>
        <p style={{ marginTop: 35, color: "var(--muted)", fontSize: 10 }}>Last updated: December 1, 2026</p>
      </div>
    </section>
  );
}
