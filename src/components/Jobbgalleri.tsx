"use client";

import Image from "next/image";

import { Klipp } from "@/components/Klipp";
import { jobb } from "@/content/jobb";
import { useSpillNarSynlig } from "@/lib/videosynlighet";

/**
 * Arbeidsgalleriet på /jobb.
 *
 * ───────────────── RUTENETT, IKKE MOSAIKK (rettet 10.12.2026) ────────────
 *
 * Første utgave brukte `columns`, så hvert element beholdt sitt eget
 * format. Det ga en ujevn underkant: spaltene ble ulikt lange, og den
 * siste sluttet et godt stykke over de andre. Påls melding: «gjør hele
 * medieseksjonen mindre og sørg for at hele seksjonen er innenfor en
 * symmetrisk ytterkant».
 *
 * Nå er det et rutenett med like celler. Ti elementer går opp i både to og
 * fem, så flaten blir et nøyaktig rektangel på begge brekkpunkter: fem i
 * bredden på skjerm, to på telefon. Ingen hengende hjørner, ingen hull.
 *
 * SEKSJONEN ER OMTRENT HALVERT i høyde. Cellene er mindre, og det er
 * meningen: galleriet skal vise bredden i arbeidet uten å skyve skjemaet
 * en skjermhøyde lenger ned. Skjemaet er det siden finnes for.
 *
 * 4:5 OG IKKE KVADRAT. Ti av tolv kildefiler er stående, og et kvadrat
 * beskjærer toppen og bunnen av dem. 4:5 er det nærmeste formatet som
 * både tåler materialet og flukter i et rutenett.
 *
 * ────────────────────────────────────────────────────────────────────────
 *
 * KLIPPENE ER DEKORATIVE og ligger bak `aria-hidden` i Klipp.tsx. Bildene
 * har ekte alt-tekst: de bærer informasjon klippene ikke gjør, og de er
 * det eneste i galleriet en skjermleser kan få noe ut av.
 *
 * INGEN BILDETEKSTER. Hvert navn under hvert element ville vært en
 * kundeliste, og kundenavn godkjennes av Pål ett for ett — se media-blokken
 * i content/jobb.ts. Seksjonens egen ingress sier hva man ser på.
 */
export function Jobbgalleri() {
  const fest = useSpillNarSynlig();

  return (
    <ul className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-5 sm:gap-3">
      {jobb.media.galleri.elementer.map((e) => (
        <li
          key={e.fil}
          className="relative aspect-[4/5] overflow-hidden rounded-flate bg-flate-dempet"
        >
          {e.type === "klipp" ? (
            <Klipp sti={`/jobb/${e.fil}`} festRef={fest(e.fil)} />
          ) : (
            <Image
              src={`/bilder/jobb/${e.fil}.jpg`}
              alt={e.alt}
              fill
              sizes="(min-width: 640px) 20vw, 45vw"
              className="object-cover"
            />
          )}
        </li>
      ))}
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
