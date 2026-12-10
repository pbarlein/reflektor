"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import { jobblogoer } from "@/content/logoer";

/**
 * Logoveggen på /jobb.
 *
 * BESTILT 10.12.2026: «logovegg med oppdaterte logoer på en kul og dynamisk
 * måte, slik at potensielle ansatte ser hvilke merkevarer vi jobber med.
 * snedig, kult og ikke for mye plass».
 *
 * ────────────────────── HVORFOR IKKE BARE LOGORADEN ──────────────────────
 *
 * Forsiden har allerede en logorad som drifter mot venstre — se
 * Logorad.tsx. Å sette den samme raden her ville kostet like mye plass og
 * sagt «klippet og limt». Og raden må være bred: elleve logoer i sine
 * riktige proporsjoner måler over 2 000 px, og det er nettopp derfor den
 * beveger seg.
 *
 * DENNE LØSER DET MOTSATTE PROBLEMET. Fire faste luker viser fire logoer av
 * gangen, og hver luke bytter sin egen logo på sin egen takt. Elleve
 * merkevarer får plass på fire logobredder, og flaten står helt stille —
 * det er bare innholdet i den som skifter.
 *
 * FORSKJØVET MED VILJE. Alle fire som bytter samtidig ville lest som en
 * oppdatering av hele flaten. Én om gangen leser som bevegelse.
 *
 * ───────────────────────── INGEN FLYTTER SEG ─────────────────────────────
 *
 * Luken har fast høyde og logoen `object-contain` inni. Logoene har vilt
 * ulike proporsjoner — Anton Sport er 9,6:1, The Well 1,3:1 — og uten en
 * fast ramme ville hvert bytte dyttet naboene sidelengs. Null layout shift
 * er ikke pynt her: flaten står rett under ingressen, over folden.
 *
 * ALLE LOGOENE LIGGER I DOM-EN HELE TIDEN, stablet i hver luke, og bare
 * opasiteten skifter. Ingen ny <img> ved hvert bytte, ingen nettverkskall
 * etter første lasting, og ingen remontering React må rydde opp i.
 *
 * ───────────────────────────── FORDELINGEN ───────────────────────────────
 *
 * Luke k får logoene der indeks % 4 === k. Med seksten logoer gir det
 * fire i hver, og to ting på kjøpet: hver logo vises i nøyaktig én luke,
 * så den samme logoen kan ALDRI stå to steder samtidig — og de mest
 * gjenkjennelige navnene, som ligger først i logoer.ts, havner i hver sin
 * luke.
 *
 * Legges en logo til i `jobblogoer`, havner den i en luke av seg selv.
 *
 * ──────────────────── BEVEGELSE OG SKJERMLESERE ──────────────────────────
 *
 * `prefers-reduced-motion` gir ikke fire stillestående luker — det ville
 * skjult sju av elleve merkevarer for den brukeren. Da rendres alle elleve
 * i en rolig rad i stedet. Samme informasjon, ingen bevegelse.
 *
 * LUKENE ER `aria-hidden`. En flate som bytter innhold under lesingen er
 * støy for en skjermleser. Navnene står i stedet i en `sr-only`-liste som
 * ligger stille og leses én gang.
 *
 * INGEN OVERSKRIFT OVER VEGGEN, samme regel som på forsiden: enhver
 * formulering ville måttet si hva kundeforholdet ER, og AGENTS.md er
 * eksplisitt på at produksjonskunder aldri navngis som SoMe-abonnenter.
 * Ingressen rett over sier allerede «vi har store merkevarer på
 * kundelisten». Veggen viser; den påstår ingenting.
 */
const LUKER = 4;

/** Millisekunder mellom hvert bytte i ÉN luke. */
const RUNDE = 3200;

export function Logovegg() {
  const [tikk, settTikk] = useState(0);
  const [rolig, settRolig] = useState(false);

  useEffect(() => {
    const sporsmal = window.matchMedia("(prefers-reduced-motion: reduce)");
    const les = () => settRolig(sporsmal.matches);
    les();
    sporsmal.addEventListener("change", les);
    return () => sporsmal.removeEventListener("change", les);
  }, []);

  useEffect(() => {
    if (rolig) return;
    /*
      ÉN KLOKKE FOR ALLE FIRE, ikke fire klokker. Den tikker fire ganger
      så ofte som en luke bytter, og hver luke plukker sitt steg ut av
      samme teller. Fire setInterval ville drevet fra hverandre over tid,
      og da ville byttene etter hvert falt sammen — altså nøyaktig det
      forskyvningen finnes for å unngå.
    */
    const id = window.setInterval(() => settTikk((t) => t + 1), RUNDE / LUKER);
    return () => window.clearInterval(id);
  }, [rolig]);

  /* Luke k eier logoene der indeks % LUKER === k. */
  const luker = Array.from({ length: LUKER }, (_, k) =>
    jobblogoer.filter((_, i) => i % LUKER === k),
  );

  return (
    <div className="mt-10 sm:mt-12">
      <ul className="sr-only">
        {jobblogoer.map((l) => (
          <li key={l.id}>{l.navn}</li>
        ))}
      </ul>

      {rolig ? (
        <ul
          aria-hidden
          className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6 rounded-flate border border-kant px-6 py-7 sm:gap-x-14"
        >
          {jobblogoer.map((l) => (
            <li key={l.id}>
              <Logo logo={l} />
            </li>
          ))}
        </ul>
      ) : (
        <ul
          aria-hidden
          className="grid grid-cols-2 gap-px overflow-hidden rounded-flate border border-kant bg-kant sm:grid-cols-4"
        >
          {luker.map((liste, k) => {
            /*
              Luke k bytter når (tikk + k) går opp i LUKER. Ved tikk = 0
              står alle fire på sin første logo — serveren og nettleseren
              rendrer altså det samme, og det er ingen hydreringsfeil å
              rydde opp i etterpå.
            */
            const steg = Math.floor((tikk + k) / LUKER);
            const aktiv = steg % liste.length;

            return (
              <li
                key={k}
                className="relative flex h-20 items-center justify-center bg-flate px-5 sm:h-24"
              >
                {liste.map((l, i) => (
                  /*
                    UT FØRST, SÅ INN. Første utgave lot de to toningene
                    gå samtidig, og midt i byttet sto begge logoene på
                    halv styrke oppå hverandre — en dobbelteksponering.
                    Den varte 0,7 sekunder av hver runde, og med fire
                    forskjøvne luker betydde det at nesten alltid én av
                    dem så ødelagt ut. Fanget på skjermbilde før
                    utrulling.

                    Nå tar den som går ut 300 ms, og den som kommer inn
                    venter de 300 ms før den starter. Flaten er tom et
                    øyeblikk i stedet for dobbel, og byttet leser som et
                    bytte.
                  */
                  <span
                    key={l.id}
                    className={`absolute inset-0 flex items-center justify-center px-5 transition-all duration-300 ease-out ${
                      i === aktiv
                        ? "translate-y-0 opacity-100 delay-300"
                        : "translate-y-1 opacity-0"
                    }`}
                  >
                    <Logo logo={l} />
                  </span>
                ))}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

/**
 * Én logo i sin egen målte størrelse.
 *
 * BREDDE OG HØYDE KOMMER FRA logoer.ts, der de er regnet ut så hver logo
 * har samme BLEKKAREAL — ikke samme høyde og ikke samme bredde. Begrunnelsen
 * står der. `max-w-full` er det eneste som er lagt til: i en luke på 165 px
 * ville Anton Sport på 211 px stukket utenfor.
 */
function Logo({ logo }: { logo: (typeof jobblogoer)[number] }) {
  return (
    <Image
      src={`/logoer/${logo.id}.png`}
      alt=""
      width={logo.bredde}
      height={logo.hoyde}
      /*
        EAGER OG LAV PRIORITET, samme avveining som i Logorad.tsx: alle
        elleve ligger i DOM-en fra start, og en lat lasting av noe som
        tones inn om tre sekunder gir et synlig hopp. `fetchPriority`
        holder dem bak heroklippet i køen. Til sammen rundt 88 kB.
      */
      loading="eager"
      fetchPriority="low"
      className="h-auto max-w-full object-contain"
      style={{ width: logo.bredde, height: logo.hoyde }}
    />
  );
}
