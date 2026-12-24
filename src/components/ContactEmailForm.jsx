"use client";

export default function ContactEmailForm({ address, children }) {
  function openDraft(event) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const subject = fields.get("subject")?.trim() || "Website feedback";
    const body = [
      fields.get("body")?.trim(),
      `From: ${fields.get("name")?.trim()}`,
      fields.get("email") && `Reply to: ${fields.get("email").trim()}`,
    ].filter(Boolean).join("\r\n\r\n");

    window.location.href = `mailto:${address}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return <form action={`mailto:${address}`} onSubmit={openDraft} className="space-y-3">{children}</form>;
}
