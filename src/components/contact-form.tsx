"use client";

import { useState } from "react";
import { EMAIL } from "@/lib/site-data";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const res = await fetch("/api/send-resume-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!res.ok) throw new Error();
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <form onSubmit={onSubmit} className="relative grid gap-5">
      <label className="block">
        <span className="font-semibold">Your email</span>
        <input className="field mt-1" type="email" name="email" autoComplete="email" maxLength={200} required />
      </label>
      <label className="block">
        <span className="font-semibold">Subject</span>
        <input className="field mt-1" type="text" name="subject" defaultValue="CV request" maxLength={200} required />
      </label>
      <label className="block">
        <span className="font-semibold">Message</span>
        <textarea className="field mt-1" name="message" rows={6} maxLength={5000} required />
      </label>
      {/* Spam trap: hidden from people, filled in by bots */}
      <input type="text" name="honey" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute left-[-9999px]" />
      <div>
        <button type="submit" className="btn btn-primary" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send message"}
        </button>
      </div>
      <div role="status">
        {status === "success" && <p className="finding">Message sent. I’ll reply by email.</p>}
        {status === "error" && (
          <p className="note">
            Your message wasn’t sent. Please try again, or email me at{" "}
            <a className="link" href={`mailto:${EMAIL}`}>
              {EMAIL}
            </a>
            .
          </p>
        )}
      </div>
    </form>
  );
}
