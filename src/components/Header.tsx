"use client";

import { useState } from "react";
import Image from "next/image";
import { nav, site } from "@/content/site";
import { asset } from "@/lib/asset";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href={asset("/#accueil")} className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <Image src={asset("/images/logo-mark.webp")} alt="" width={36} height={37} priority />
          <span className="font-bold text-navy">
            <span className="sm:hidden">{site.shortName}</span>
            <span className="hidden sm:inline">{site.name}</span>
          </span>
        </a>

        <nav aria-label="Navigation principale" className="hidden items-center gap-6 lg:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={asset(item.href)}
              className="text-sm font-medium text-navy-deep hover:text-brand"
            >
              {item.label}
            </a>
          ))}
          <a
            href={asset("/#rejoindre")}
            className="rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-navy-deep hover:bg-accent-dark"
          >
            Rejoindre
          </a>
        </nav>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-navy hover:bg-tint lg:hidden"
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <nav id="menu-mobile" aria-label="Navigation mobile" className="border-t border-line bg-white lg:hidden">
          <ul className="mx-auto flex max-w-6xl flex-col px-5 py-3">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={asset(item.href)}
                  className="block rounded-lg px-3 py-3 text-base font-medium text-navy-deep hover:bg-tint"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href={asset("/#rejoindre")}
                className="block rounded-lg bg-accent px-3 py-3 text-center font-semibold text-navy-deep"
                onClick={() => setOpen(false)}
              >
                Rejoindre la communauté
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
