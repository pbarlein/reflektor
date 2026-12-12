"use client";

import { useState } from "react";

import type { Prompt } from "@/content/prompter";

/**
 * Ett promptkort, med kopiknapp.
 *
 * ── KLIENTKODE, OG BARE DETTE ─────────────────────────────────────────────
 *
 * Hele siden kunne vært en klientkomponent. Den er det ikke: kopiering er
 * det eneste som trenger en nettleser, så det er det eneste som sendes dit.
 *
 * ── KNAPPEN STÅR ØVERST TIL HØYRE ─────────────────────────────────────────
 *
 * Der øyet lander, ikke under teksten der den må letes opp. Prompten er
 * det man kom for; knappen er handlingen, og de skal være på samme linje
 * som tittelen.
 */
export function Promptkort({ prompt: p }: { prompt: Prompt }) {
  const [kopiert, setKopiert] = useState(false);

  async function kopier() {
    try {
      await navigator.clipboard.writeText(p.prompt);
      setKopiert(true);
      window.setTimeout(() => setKopiert(false), 2000);
    } catch {
      /*
       * Utklippstavlen kan nektes av nettleseren. Da skal knappen si fra i
       * stedet for å se ut som den virket — teksten står synlig under og
       * kan markeres for hånd.
       */
      setKopiert(false);
    }
  }

  return (
    <li className="rounded-flate border border-kant bg-kort">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-b border-kant px-6 py-4">
        <div>
          <span className="font-sans text-[0.6875rem] font-semibold tracking-[0.12em] text-aksent-tekst uppercase">
            {p.naar}
          </span>
          <h2 className="mt-1 text-[1.125rem] font-medium text-pretty text-blekk">
            {p.tittel}
            {!p.godkjent && (
              <span className="ml-2.5 align-middle font-sans text-[0.625rem] font-semibold tracking-[0.1em] text-blekk-svak uppercase">
                Utkast
              </span>
            )}
          </h2>
        </div>
        <button
          type="button"
          onClick={() => void kopier()}
          aria-live="polite"
          className="shrink-0 rounded-interaktiv border border-aksent bg-aksent px-3.5 py-2 font-sans text-[0.8125rem] font-medium text-[color:var(--text-on-accent)] transition-colors hover:border-[color:var(--action-primary-hover)] hover:bg-[color:var(--action-primary-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aksent motion-reduce:transition-none"
        >
          {kopiert ? "Kopiert" : "Kopier"}
        </button>
      </div>

      <div className="px-6 py-5">
        {/*
          Monospace på dempet flate. Den skal se ut som noe man limer inn,
          ikke som noe man leser. Klammene står synlige med vilje — en
          prompt som later som den er ferdig utfylt, blir sendt med feil
          kundenavn i.
        */}
        <p className="rounded-interaktiv bg-dempet px-4 py-3.5 font-mono text-[0.8125rem] leading-relaxed text-pretty text-blekk">
          {p.prompt}
        </p>
        <p className="mt-3 font-sans text-[0.75rem] text-blekk-svak">
          Du får: {p.ut}
        </p>
      </div>
    </li>
  );
}
