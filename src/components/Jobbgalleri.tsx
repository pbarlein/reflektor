"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

import { Klipp } from "@/components/Klipp";
import { jobb } from "@/content/jobb";
import { useSpillNarSynlig } from "@/lib/videosynlighet";

/**
 * Arbeidsgalleriet på /jobb.
 *
 * ────────────── TI RUTER SOM BYTTER INNHOLD (10.12.2026) ─────────────────
 *
 * Bestilt av Pål: «veksle gjevnt mellom flere medier fra både mappen med
 * gamle eksempler og nye, og vekt video noe mer. bruk samme effekt som med
 * logoene der du bytter ut mediene tilfeldig i hver enkelt rute.»
 *
 * SAMME MEKANIKK SOM LOGOVEGGEN, og den er forklart i sin helhet der: én
 * klokke for alle rutene, hver rute plukker sitt steg ut av samme teller,
 * og byttene er forskjøvet så bare én rute skifter om gangen. Den som går
 * ut tar 300 ms, den som kommer inn venter de 300 ms — aldri to medier
 * oppå hverandre.
 *
 * MEDIENE LIGGER I content/jobb.ts, fordelt på luker. Hvert medium hører
 * til nøyaktig én luke, så det samme klippet kan ikke stå to steder
 * samtidig.
 *
 * ──────────────── BARE ÉTT KLIPP SPILLER PER LUKE ────────────────────────
 *
 * DETTE ER HELE GRUNNEN TIL AT LUKENE HAR FAST TYPE. Et spillende <video>
 * koster dekoder, strøm og båndbredde, og nettlesere har tak på hvor mange
 * som kan spille samtidig — Safari særlig. Seks videoluker betyr at det
 * aldri spiller mer enn seks klipp, uansett hvor lenge siden står åpen.
 *
 * DE SOM IKKE ER AKTIVE, RENDRES SOM PLAKATBILDE og ikke som <video>.
 * Plakaten er klippets eget førstebilde på rundt 25 kB, så overgangen ser
 * lik ut — men et klipp lastes først når det blir aktivt i sin luke, og
 * det er forskjellen på noen hundre kilobyte og elleve megabyte.
 *
 * RUTENETTET STÅR SOM FØR: ti like celler, fem i bredden på skjerm og to
 * på telefon, så ytterkanten er et nøyaktig rektangel. Det var Påls
 * bestilling 10.12.2026, og den gjelder fortsatt.
 *
 * 4:5 OG IKKE KVADRAT. Materialet er stående, og et kvadrat beskjærer
 * toppen og bunnen av det.
 *
 * KLIPPENE ER DEKORATIVE og ligger bak `aria-hidden` i Klipp.tsx. Bildene
 * har ekte alt-tekst — men bare det som er aktivt i ruta, ellers ville en
 * skjermleser hørt tjuetre bildebeskrivelser på rad for ti ruter.
 *
 * INGEN BILDETEKSTER. Hvert navn under hver rute ville vært en kundeliste,
 * og kundenavn godkjennes av Pål ett for ett.
 */

/**
 * Millisekunder mellom hvert bytte i ÉN rute.
 *
 * NI SEKUNDER OG IKKE FEM, og tallet er målt fram. Logoveggen bytter hvert
 * 3,2. sekund, og det er riktig for en logo: den er lest på et blunk. Et
 * klipp er åtte sekunder langt, og med fem sekunders takt rakk ingen av
 * dem å spilles ferdig før de ble byttet bort.
 *
 * Det kostet også båndbredde. Hver gang et klipp pauses og settes i gang
 * igjen, henter nettleseren en ny del av fila — målt til 21,7 MB på tretti
 * sekunder mot 11 MB klipp til sammen. Ni sekunder gir hvert klipp tid til
 * å gå rundt én gang, og skjærer ned på gjenopptakelsene.
 *
 * Rutene bytter fortsatt én om gangen: klokka tikker ti ganger raskere, og
 * hver rute plukker sitt steg ut av samme teller.
 */
const RUNDE = 9000;

export function Jobbgalleri() {
  const luker = jobb.media.galleri.luker;
  const [tikk, settTikk] = useState(0);
  const [rolig, settRolig] = useState(false);

  useEffect(() => {
    const sporsmal = window.matchMedia("(prefers-reduced-motion: reduce)");
    const les = () => settRolig(sporsmal.matches);
    les();
    sporsmal.addEventListener("change", les);
    return () => sporsmal.removeEventListener("change", les);
  }, []);

  /*
    ÉN KLOKKE FOR ALLE TI, ikke ti klokker. Den tikker ti ganger så ofte
    som en rute bytter, og hver rute plukker sitt steg ut av samme teller.
    Ti setInterval ville drevet fra hverandre over tid, og da ville byttene
    etter hvert falt sammen — altså nøyaktig det forskyvningen finnes for
    å unngå.
  */
  useEffect(() => {
    if (rolig) return;
    const id = window.setInterval(
      () => settTikk((t) => t + 1),
      RUNDE / luker.length,
    );
    return () => window.clearInterval(id);
  }, [rolig, luker.length]);

  /*
    ─────────────── EGEN AVSPILLING, IKKE useSpillNarSynlig ───────────────

    Den delte hooken observerer de <video>-elementene som finnes NÅR den
    kjører, én gang, i en effekt med tom avhengighetsliste. Det er riktig
    for en flate der klippene står i ro — forsiden, bloggen, tjeneste-
    sidene — og feil her, der innholdet i hver rute skifter.

    HER OBSERVERES RUTENETTET, IKKE HVERT KLIPP. De ti cellene står inntil
    hverandre, så én observatør på <ul>-en svarer på det eneste spørsmålet
    som betyr noe: er galleriet i bildet?

    ──────────── ALLE KLIPP ER MONTERT, BARE ÉTT SPILLER PER LUKE ─────────

    MÅLT, OG DET VAR DYRT. Første utgave monterte bare det aktive klippet
    og kastet det ved bytte. Da ble den samme fila hentet på nytt hver
    gang den kom tilbake: 50 MB etter tretti sekunder i galleriet, mot
    elleve megabyte klipp til sammen. Statiske filer i public/ serveres
    med `max-age=0`, så nettleseren spurte over nett hver gang.

    Nå står alle klippene montert med `preload="none"`. Et montert klipp
    som ikke spiller koster ingenting før det spilles første gang, og
    etterpå ligger dataene i elementet — det samme klippet hentes aldri to
    ganger. Taket er dermed de elleve megabytene, uansett hvor lenge siden
    står åpen.

    PLAKAT OG `preload` SETTES NÅR KLIPPET BLIR AKTIVT, ikke før. Se
    Klipp.tsx for hvorfor plakaten ligger i `data-plakat` og ikke i
    markeringen fra start.
  */
  const rutenett = useRef<HTMLUListElement | null>(null);
  const [synlig, settSynlig] = useState(false);
  const spillere = useRef<Record<string, HTMLVideoElement>>({});

  useEffect(() => {
    const el = rutenett.current;
    if (!el) return;
    const iakt = new IntersectionObserver(
      ([post]) => settSynlig(post.isIntersecting),
      { threshold: 0, rootMargin: "200px 0px 200px 0px" },
    );
    iakt.observe(el);
    return () => iakt.disconnect();
  }, []);

  const fest = useCallback(
    (nokkel: string) => (el: HTMLVideoElement | null) => {
      if (el) spillere.current[nokkel] = el;
      else delete spillere.current[nokkel];
    },
    [],
  );

  /*
    Spiller det som er aktivt, pauser alt annet. Kjører ved hvert bytte og
    når galleriet kommer inn i eller ut av bildet.
  */
  useEffect(() => {
    const aktive = new Set<string>();
    if (synlig && !rolig) {
      luker.forEach((luke, k) => {
        if (luke.type !== "klipp") return;
        const steg = Math.floor((tikk + k) / luker.length);
        aktive.add(luke.medier[(steg + k) % luke.medier.length].sti);
      });
    }
    for (const [nokkel, v] of Object.entries(spillere.current)) {
      if (aktive.has(nokkel)) {
        const plakat = v.dataset.plakat;
        if (plakat && !v.poster) v.poster = plakat;
        if (v.preload === "none") v.preload = "metadata";
        // play() avvises i skjult fane og i strømsparing på iOS. Normalt.
        void v.play().catch(() => {});
      } else if (!v.paused) {
        v.pause();
      }
    }
  }, [tikk, synlig, rolig, luker]);

  return (
    <ul
      ref={rutenett}
      className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-5 sm:gap-3"
    >
      {luker.map((luke, k) => {
        /*
          STARTINDEKSEN ER FORSKJØVET MED `k`. Uten den ville hver luke
          åpnet på sitt første medium, og førstevisningen blitt den samme
          hver gang. Den er fortsatt bestemt, så serveren og nettleseren
          rendrer det samme ved tikk = 0.
        */
        const steg = Math.floor((tikk + k) / luker.length);
        const aktiv = (steg + k) % luke.medier.length;

        return (
          <li
            key={k}
            className="relative aspect-[4/5] overflow-hidden rounded-flate bg-flate-dempet"
          >
            {luke.medier.map((m, i) => (
              <span
                key={m.sti}
                /*
                  EKTE KRYSSFADE HER, i motsetning til logoveggen.

                  Veggen lar den ene gå helt ut før den andre kommer inn,
                  fordi to logoer oppå hverandre på halv styrke ser ut som
                  en trykkfeil. Galleriet er fullflate-bilder, og der er
                  det motsatt: et opphold mellom de to gir en TOM rute i
                  et rutenett av bilder. Med ti ruter som bytter etter tur
                  sto det nesten alltid en blank celle et sted. Fanget på
                  skjermbilde før utrulling.

                  To bilder som toner over hverandre leser som en
                  overgang. 500 ms, og ingen forsinkelse.
                */
                className={`absolute inset-0 transition-opacity duration-500 ease-in-out ${
                  i === aktiv ? "opacity-100" : "opacity-0"
                }`}
              >
                {luke.type === "klipp" ? (
                  <Klipp sti={m.sti} festRef={fest(m.sti)} />
                ) : (
                  <Image
                    src={`${m.sti}.jpg`}
                    alt={i === aktiv ? m.alt : ""}
                    aria-hidden={i === aktiv ? undefined : true}
                    fill
                    sizes="(min-width: 640px) 20vw, 45vw"
                    className="object-cover"
                  />
                )}
              </span>
            ))}
          </li>
        );
      })}
    </ul>
  );
}

/**
 * Det liggende klippet som eget bånd.
 *
 * EGEN KOMPONENT, fordi den trenger sin egen `useSpillNarSynlig`. Hooken
 * holder et register over elementene den skal observere, og å dele ett
 * register mellom to seksjoner som står langt fra hverandre på siden gir
 * ingenting — det er to uavhengige flater.
 */
export function Jobbband() {
  const fest = useSpillNarSynlig();

  return (
    <div className="relative aspect-video overflow-hidden rounded-medie bg-flate-dempet">
      <Klipp sti={`/jobb/${jobb.media.band.fil}`} festRef={fest("band")} />
    </div>
  );
}
