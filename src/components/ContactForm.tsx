"use client";

import type { FormEvent } from "react";
import { contact, site } from "@/content/site";

/**
 * Formulaire de contact sans serveur : le message est préparé puis ouvert
 * dans WhatsApp ou dans la messagerie du visiteur, selon le bouton choisi.
 */
type Channel = "whatsapp" | "email";

const inputClass =
  "mt-1.5 w-full rounded-lg border border-[#8ea3d9] bg-white px-3 py-2.5 text-sm text-navy-deep outline-none focus:border-brand focus:ring-2 focus:ring-brand/20";

export function ContactForm() {
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const submitter = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const channel: Channel = submitter?.value === "email" ? "email" : "whatsapp";
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") || "").trim();
    const subject = String(data.get("subject") || "").trim();
    const message = String(data.get("message") || "").trim();

    if (channel === "whatsapp") {
      const text = [
        `Bonjour Oqelys, je suis ${name}.`,
        subject ? `Objet : ${subject}` : null,
        "",
        message,
      ]
        .filter((line) => line !== null)
        .join("\n");
      window.open(
        `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(text)}`,
        "_blank",
        "noopener,noreferrer",
      );
      return;
    }

    const body = `${message}\n\n${name}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
      subject || `Message de ${name}`,
    )}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form onSubmit={onSubmit} className="rounded-2xl border border-line bg-white p-6 sm:p-7">
      <h3 className="text-lg font-bold text-navy">{contact.formTitle}</h3>
      <div className="mt-4 space-y-4">
        <label className="block text-sm font-semibold text-navy">
          Nom complet <span className="text-accent-dark">*</span>
          <input name="name" required autoComplete="name" className={inputClass} />
        </label>
        <label className="block text-sm font-semibold text-navy">
          Objet
          <input name="subject" className={inputClass} />
        </label>
        <label className="block text-sm font-semibold text-navy">
          Message <span className="text-accent-dark">*</span>
          <textarea name="message" required rows={4} className={`${inputClass} resize-y`} />
        </label>
      </div>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <button
          type="submit"
          value="whatsapp"
          className="rounded-lg bg-[#1f9d55] px-4 py-3 text-sm font-semibold text-white hover:bg-[#17803f]"
        >
          Envoyer par WhatsApp
        </button>
        <button
          type="submit"
          value="email"
          className="rounded-lg border border-brand px-4 py-3 text-sm font-semibold text-brand hover:bg-tint"
        >
          Envoyer par e-mail
        </button>
      </div>
    </form>
  );
}
