"use client";
import { FormEvent, useState } from "react";
import { Arrow } from "./arrow";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formElement = event.currentTarget;
    setStatus("loading");
    setMessage("");
    const form = new FormData(formElement);
    const payload = Object.fromEntries(form.entries());
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Something went wrong. Please try WhatsApp.");
      setStatus("success");
      setMessage("Thank you. Your message has been sent. We'll get back to you soon.");
      formElement.reset();
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Unable to send your message.");
    }
  }
  return (
    <form onSubmit={submit} style={{ display: "grid", gap: 16 }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        <label style={{ display: "grid", gap: 8, fontSize: 11, fontWeight: 700 }}>Your name<input className="input" name="name" placeholder="e.g. Priya Shah" required minLength={2} maxLength={80} /></label>
        <label style={{ display: "grid", gap: 8, fontSize: 11, fontWeight: 700 }}>Email address<input className="input" name="email" type="email" placeholder="you@company.com" required maxLength={254} /></label>
      </div>
      <label style={{ display: "grid", gap: 8, fontSize: 11, fontWeight: 700 }}>What do you need help with?
        <select className="input" name="service" defaultValue="Custom software development">
          <option>Custom software development</option><option>SaaS application</option><option>Website / web application</option><option>Restaurant POS system</option><option>Something else</option>
        </select>
      </label>
      <label style={{ display: "grid", gap: 8, fontSize: 11, fontWeight: 700 }}>Tell us a little about your project<textarea className="input" name="message" placeholder="What are you looking to build? What problem should it solve?" required minLength={10} maxLength={4000} rows={5} style={{ resize: "vertical" }} /></label>
      <div style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }} aria-hidden="true">
        <label>Leave this field empty<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <button className="pill-button" type="submit" disabled={status === "loading"} style={{ border: 0, justifySelf: "start", opacity: status === "loading" ? .65 : 1 }}>
        {status === "loading" ? "Sending..." : "Send project enquiry"} <Arrow />
      </button>
      <p aria-live="polite" style={{ minHeight: 20, fontSize: 12, color: status === "error" ? "#a34c3e" : status === "success" ? "#55765c" : "var(--muted)" }}>{message}</p>
      <p style={{ fontSize: 10, color: "var(--muted)", lineHeight: 1.7 }}>Your details are used only to respond to this enquiry. Prefer WhatsApp? <a href="https://wa.me/917021358411" target="_blank" rel="noreferrer" style={{ color: "var(--clay-dark)", textDecoration: "underline" }}>Message us directly.</a></p>
      <style>{`@media(max-width:560px){form>div:first-child{grid-template-columns:1fr!important}}`}</style>
    </form>
  );
}
