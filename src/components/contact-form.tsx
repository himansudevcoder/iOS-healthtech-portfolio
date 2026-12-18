"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { site } from "@/data/site";

const field = "mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 text-base placeholder:text-muted-foreground/70";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") ?? "");
    const from = String(f.get("email") ?? "");
    const message = String(f.get("message") ?? "");
    const subject = `Website message from ${name}`;
    const body = `${message}\n\n${name}\n${from}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div>
        <label htmlFor="name" className="text-sm font-medium">Your name</label>
        <input id="name" name="name" required autoComplete="name" className={field} />
      </div>
      <div>
        <label htmlFor="email" className="text-sm font-medium">Your email</label>
        <input id="email" name="email" type="email" required autoComplete="email" className={field} />
      </div>
      <div>
        <label htmlFor="message" className="text-sm font-medium">How can I help?</label>
        <textarea id="message" name="message" required rows={5} className={field} />
      </div>
      <Button type="submit" size="lg">Send message</Button>
      <p role="status" className="min-h-6 text-sm text-muted-foreground">
        {sent ? "Your email app should open with the message ready to send." : "This opens your email app with the message filled in."}
      </p>
    </form>
  );
}
