"use client";

import { ArrowUpRight, Copy } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";

export function ContactForm({ email }: { email: string }) {
  const [status, setStatus] = useState("");
  const controls = useRef<HTMLFieldSetElement>(null);
  const fallback = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (controls.current) controls.current.disabled = false;
    if (fallback.current) fallback.current.hidden = true;
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const subject = String(fields.get("subject")).trim();
    const message = String(fields.get("message")).trim();
    const name = String(fields.get("name")).trim();
    const reply = String(fields.get("reply")).trim();
    if (!subject || !message || !name) {
      setStatus("Please enter a name, subject, and message.");
      return;
    }
    const body = `${message}\n\nFrom ${name}\nReply to ${reply}`;
    const submitter = (event.nativeEvent as SubmitEvent).submitter;
    if (email && submitter?.getAttribute("value") !== "copy") {
      const draft = document.createElement("a");
      const encodedBody = encodeURIComponent(body.replace(/\r?\n/g, "\r\n"));
      draft.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodedBody}`;
      draft.target = "_blank";
      draft.rel = "noopener";
      draft.click();
      setStatus("If your email app doesn’t open, copy the draft and paste it into a new email.");
      return;
    }
    try {
      await navigator.clipboard.writeText(`${subject}\n\n${body}`);
      setStatus("Draft copied to your clipboard.");
    } catch {
      setStatus("Clipboard access is unavailable. You can select and copy the text from the fields.");
    }
  }

  return <form className="contact-form glass" onSubmit={handleSubmit}>
    <fieldset ref={controls} className="contents" disabled>
      <div className="form-row">
        <label>Name<input name="name" autoComplete="name" required maxLength={100} placeholder="Your name" /></label>
        <label>Email<input name="reply" type="email" autoComplete="email" required maxLength={254} placeholder="Your email address" /></label>
      </div>
      <label>Subject<input name="subject" required maxLength={120} placeholder="What’s on your mind?" /></label>
      <label>Message<textarea name="message" rows={4} required maxLength={1800} placeholder="Write your message…" /></label>
      {!email && <p className="form-note">Email is pending. You can copy your draft or use the GitHub profile to connect.</p>}
      <div className="flex flex-wrap gap-2">
        {email && <button className="button primary" type="submit">Open email draft <ArrowUpRight size={17} /></button>}
        <button className={`button ${email ? "secondary" : "primary"}`} type="submit" value="copy">Copy message draft <Copy size={16} /></button>
      </div>
      <p className="form-status" role="status">{status}</p>
    </fieldset>
    <p ref={fallback} className="form-note">If the form is unavailable, use the contact links above.</p>
  </form>;
}
