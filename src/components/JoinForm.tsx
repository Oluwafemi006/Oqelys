"use client";

import { useState, type FormEvent } from "react";
import { join, site } from "@/content/site";
import { asset } from "@/lib/asset";

/**
 * Formulaire de candidature, traité par Netlify Forms.
 *
 * Netlify détecte le formulaire grâce à public/__forms.html (même nom de
 * formulaire, mêmes noms de champs) et reçoit les réponses envoyées ici.
 * Les candidatures sont visibles dans Netlify > Forms, et peuvent être
 * envoyées par e-mail (Forms > Form notifications).
 *
 * Option : si NEXT_PUBLIC_JOIN_FORM_ENDPOINT est défini (ex. une URL Formspree),
 * les réponses y sont envoyées en JSON à la place.
 */
const FORM_NAME = "rejoindre";
const endpoint = process.env.NEXT_PUBLIC_JOIN_FORM_ENDPOINT;

type Status = "idle" | "sending" | "sent" | "error";

const inputClass =
  "mt-1.5 w-full rounded-lg border border-[#8ea3d9] bg-white px-3 py-2.5 text-sm text-navy-deep outline-none focus:border-brand focus:ring-2 focus:ring-brand/20";

async function send(form: HTMLFormElement) {
  const formData = new FormData(form);

  if (endpoint) {
    return fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(Object.fromEntries(formData)),
    });
  }

  // Netlify Forms : POST vers le fichier statique détecté au déploiement.
  return fetch(asset("/__forms.html"), {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams(formData as unknown as Record<string, string>).toString(),
  });
}

export function JoinForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const res = await send(form);
      if (!res.ok) throw new Error(String(res.status));
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <form
      name={FORM_NAME}
      onSubmit={onSubmit}
      className="rounded-2xl bg-white p-6 shadow-lg sm:p-7"
    >
      <input type="hidden" name="form-name" value={FORM_NAME} />
      {/* Piège anti-spam : invisible pour les humains, rempli par les robots. */}
      <p className="hidden" aria-hidden="true">
        <label>
          Ne pas remplir : <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>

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
        {status === "sent" && (
          <span className="text-green-700">Merci ! Ta candidature a bien été envoyée.</span>
        )}
        {status === "error" && (
          <span className="text-red-700">
            L&apos;envoi a échoué. Réessaie, ou écris-nous à {site.email}.
          </span>
        )}
      </p>
    </form>
  );
}
