"use client";

import { useState } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setStatus("");
    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: String(form.get("name")),
        email: String(form.get("email")),
        message: String(form.get("message")),
        website: String(form.get("website")),
      }),
    });
    const result = await response.json();
    setStatus(result.error || result.message || "Message sent.");
    setLoading(false);
    if (response.ok) event.currentTarget.reset();
  }

  return (
    <form className="contact-form" onSubmit={submit}>
      <input name="name" required minLength={2} maxLength={100} placeholder="Your name" />
      <input name="email" required type="email" maxLength={254} placeholder="Email address" />
      <textarea name="message" required minLength={10} maxLength={5000} placeholder="Tell me about your project" />
      <input className="honeypot" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button type="submit" disabled={loading}>{loading ? "Sending..." : "Send message"}</button>
      {status && <p role="status">{status}</p>}
    </form>
  );
}
