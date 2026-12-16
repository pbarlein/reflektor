"use client";

import { useState } from "react";

import { Merkelapp } from "@/components/Merkelapp";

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
  /*
    TRE TILSTANDER, IKKE TO.

    Her sto `kopiert: boolean`, og `catch` satte den til `false`. Nektet
    nettleseren utklippstavlen, skjedde det altså INGENTING: knappen sto
    igjen og sa «Kopier», og den som trykket visste ikke om hen hadde
    bommet eller om siden var ødelagt.

    Kommentaren sa riktignok at knappen skulle «si fra i stedet for å se ut
    som den virket». Den gjorde bare ikke det. Nå gjør den det.
  */
  const [status, settStatus] = useState<"klar" | "kopiert" | "feilet">("klar");

  async function kopier() {
    try {
      await navigator.clipboard.writeText(p.prompt);
      settStatus("kopiert");
      window.setTimeout(() => settStatus("klar"), 2000);
    } catch {
      /*
       * Utklippstavlen kan nektes — usikker kontekst, eller en innstilling.
       * Teksten står synlig rett under og kan markeres for hånd, og det er
       * nøyaktig det knappen nå sier.
       */
      settStatus("feilet");
      window.setTimeout(() => settStatus("klar"), 4000);
    }
  }

  const kopiert = status === "kopiert";

  return (
    <li className="rounded-flate border border-kant bg-kort">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-b border-kant px-6 py-4">
        <div>
          <Merkelapp som="span" grad="liten" tone="aksent">
            {p.naar}
          </Merkelapp>
          <h2 className="mt-1 text-[1.125rem] font-medium text-pretty text-blekk">
            {p.tittel}
            {!p.godkjent && (
              <span className="ml-2.5 align-middle font-sans text-[0.625rem] font-semibold tracking-[0.1em] text-blekk-svak uppercase">
                Utkast
              </span>
            )}
          </h2>
        </div>
        {/*
          ── KVITTERINGEN ER ET MERKE, IKKE BARE ET ORD ──────────────────────

          Knappen byttet før tekst fra «Kopier» til «Kopiert» og ikke noe
          mer. Det er riktig informasjon på feil sted: øyet står på
          prompten man skal lime inn, ikke på knappen man nettopp forlot.

          Nielsen Norman bruker nøyaktig dette som eksempel — en handling
          hvis eneste kvittering er en liten tekstendring, er en kvittering
          man går glipp av, og en kort bevegelse er det som fanger den.

          Haken skaleres inn på 140 ms med husets egen kurve. Det er
          `transform` og `opacity` og ingenting annet: begge går på
          komposisjonslaget og utløser verken layout eller maling. Under
          `prefers-reduced-motion: reduce` er varigheten 0 ms av seg selv —
          se tokens/motion.css. Da bytter haken bare på, og den bærer
          fortsatt informasjonen.
        */}
        <button
          type="button"
          onClick={() => void kopier()}
          aria-live="polite"
          className={`flex shrink-0 items-center gap-1.5 rounded-interaktiv border px-3.5 py-2 font-sans text-[0.8125rem] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aksent motion-reduce:transition-none ${
            status === "feilet"
              ? "border-varsel bg-[color:var(--varsel-flate)] text-varsel"
              : "border-aksent bg-aksent text-[color:var(--text-on-accent)] hover:border-[color:var(--action-primary-hover)] hover:bg-[color:var(--action-primary-hover)]"
          }`}
        >
          <span
            aria-hidden
            className={`transition-transform duration-[var(--duration-fast)] ${
              kopiert ? "scale-100" : "scale-0"
            } ${kopiert ? "w-3.5" : "w-0"} origin-center overflow-hidden`}
          >
            ✓
          </span>
          {status === "feilet"
            ? "Marker og kopier selv"
            : kopiert
              ? "Kopiert"
              : "Kopier"}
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
