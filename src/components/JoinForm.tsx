"use client";

import { useState, type FormEvent } from "react";
import { join, site } from "@/content/site";

/**
 * Formulaire de candidature.
 *
 * - Si NEXT_PUBLIC_JOIN_FORM_ENDPOINT est défini (ex. une URL Formspree ou une
 *   API maison), les réponses y sont envoyées en JSON.
 * - Sinon, le formulaire ouvre la messagerie du visiteur avec un e-mail
 *   pré-rempli vers l'adresse de la communauté.
 */
const endpoint = process.env.NEXT_PUBLIC_JOIN_FORM_ENDPOINT;

type Status = "idle" | "sending" | "sent" | "error";

const inputClass =
  "mt-1.5 w-full rounded-lg border border-[#8ea3d9] bg-white px-3 py-2.5 text-sm text-navy-deep outline-none focus:border-brand focus:ring-2 focus:ring-brand/20";

export function JoinForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;

    if (!endpoint) {
      const body = [
        `Nom complet : ${data.name}`,
        `E-mail : ${data.email}`,
        `Domaine d'intérêt : ${data.interest}`,
        "",
        "Motivation :",
        data.motivation,
      ].join("\n");
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
        `Candidature Oqelys : ${data.name}`,
      )}&body=${encodeURIComponent(body)}`;
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={onSubmit} className="rounded-2xl bg-white p-6 shadow-lg sm:p-7">
      <div className="space-y-4">
        <label className="block text-sm font-semibold text-navy">
          Nom complet
          <input name="name" required autoComplete="name" className={inputClass} />
        </label>
        <label className="block text-sm font-semibold text-navy">
          Adresse e-mail
          <input name="email" type="email" required autoComplete="email" className={inputClass} />
        </label>
        <label className="block text-sm font-semibold text-navy">
          Domaine d&apos;intérêt
          <input name="interest" required className={inputClass} />
        </label>
        <label className="block text-sm font-semibold text-navy">
          Motivation
          <textarea name="motivation" required rows={4} className={`${inputClass} resize-y`} />
        </label>
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-6 w-full rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-navy-deep hover:bg-accent-dark disabled:opacity-60"
      >
        {status === "sending" ? "Envoi…" : join.submitLabel}
      </button>

      <p role="status" aria-live="polite" className="mt-3 text-center text-sm">
        {status === "sent" && <span className="text-green-700">Merci ! Ta candidature a bien été envoyée.</span>}
        {status === "error" && (
          <span className="text-red-700">
            L&apos;envoi a échoué. Réessaie, ou écris-nous à {site.email}.
          </span>
        )}
      </p>
    </form>
  );
}
