"use client";

import Image from "next/image";

import { Klipp } from "@/components/Klipp";
import { jobb } from "@/content/jobb";
import { useSpillNarSynlig } from "@/lib/videosynlighet";

/**
 * Arbeidsgalleriet på /jobb.
 *
 * MOSAIKK OG IKKE RUTENETT, fordi materialet har tre formater: stående,
 * kvadratisk og liggende. Et rutenett med én fast cellehøyde ville beskåret
 * alle tre til samme form, og da forsvinner nettopp det som er argumentet —
 * at en produksjonsdag leverer til flere flater.
 *
 * `columns` GIR MOSAIKKEN GRATIS. Hvert element beholder sitt eget forhold,
 * og nettleseren fordeler dem i spalter uten at noe skal måles i
 * JavaScript. Rekkefølgen leses nedover spalte for spalte, som i en
 * bildeserie — det er riktig her, der ingen av elementene er et steg i en
 * rekkefølge.
 *
 * `break-inside-avoid` ER IKKE VALGFRI. Uten den deler nettleseren et
 * element på tvers av to spalter, og et klipp i to halvdeler er ikke en
 * skjønnhetsfeil — det er en ødelagt flate.
 *
 * KLIPPENE ER DEKORATIVE og ligger bak `aria-hidden` i Klipp.tsx.
 * Bildene har ekte alt-tekst: de bærer informasjon klippene ikke gjør, og
 * de er det eneste i galleriet en skjermleser kan få noe ut av.
 *
 * INGEN BILDETEKSTER. Hvert navn under hvert element ville vært en
 * kundeliste, og kundenavn godkjennes av Pål ett for ett — se media-blokken
 * i content/jobb.ts. Seksjonens egen ingress sier hva man ser på.
 */
export function Jobbgalleri() {
  const fest = useSpillNarSynlig();

  return (
    <div className="mt-10 columns-2 gap-3 sm:gap-4 lg:columns-3">
      {jobb.media.galleri.elementer.map((e) => (
        <div
          key={e.fil}
          className={`mb-3 break-inside-avoid overflow-hidden rounded-medie bg-flate-dempet sm:mb-4 ${
            e.format === "kvadrat" ? "aspect-square" : "aspect-[2/3]"
          } relative`}
        >
          {e.type === "klipp" ? (
            <Klipp sti={`/jobb/${e.fil}`} festRef={fest(e.fil)} />
          ) : (
            <Image
              src={`/bilder/jobb/${e.fil}.jpg`}
              alt={e.alt}
              fill
              sizes="(min-width: 1024px) 30vw, 45vw"
              className="object-cover"
            />
          )}
        </div>
      ))}
    </div>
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
