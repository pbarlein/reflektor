import { Blarad } from "@/components/Blarad";
import { Medieflate } from "@/components/Medieflate";
import { Merkelapp } from "@/components/Merkelapp";
import { VEGGEN } from "@/content/vegg";

/**
 * Arbeidsveggen: én rad med stillbilder og klipp om hverandre.
 *
 * Hva den gjør på en internside, og hvorfor ingen motiver er navngitt, står
 * i `src/content/vegg.ts`. Her står bare hvordan den er satt.
 *
 * ── ÉN FAST HØYDE, BREDDEN FØLGER AV FORMATET ─────────────────────────────
 *
 * Raden flukter på topp og bunn uansett hva som ligger i den. Et stående
 * klipp blir smalt, et liggende blir bredt, og ingen av dem beskjæres til
 * et format motivet ikke tåler. Alternativet — lik bredde på alt — ville
 * tvunget 9:16-klippene inn i en liggende ramme, og da er riggen i toppen
 * av bildet det første som ryker.
 *
 * ── CSS-EN ER GJENBRUKT, IKKE NYSKREVET ───────────────────────────────────
 *
 * `.rad-spor` og `.rad-maske` lå i globals.css fra den gang oppslagene lå
 * i vannrette rader på forsiden. De radene ble erstattet av fasene i
 * desember, og klassene ble stående ubrukt. De er skrevet for nøyaktig
 * dette: skjult rullefelt med rullingen i behold, scroll-snap per element,
 * og en maske i høyre kant som viser at raden fortsetter.
 *
 * ── SELVE SPORET LIGGER I `Blarad.tsx` ────────────────────────────────────
 *
 * Flyttet dit 16.12.2026, da raden fikk blaknapper. Grunnen står der: med
 * skjult rullefelt kunne en musbruker ikke bla i det hele tatt — hjulet
 * ruller siden, ikke raden. Tastatur, touch og styreflate virket.
 *
 * `Blarad` eier `tabIndex`, `role="group"` og navnet. Hvert enkelt bilde er
 * IKKE i tabrekkefølgen — de er dekorative, og tolv stopp uten handling er
 * en felle, ikke tilgjengelighet.
 */
export function Veggen() {
  return (
    <section aria-labelledby="veggen-tittel">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-b border-kant-regel pb-3">
        <Merkelapp som="h2" id="veggen-tittel">
          Spennvidden
        </Merkelapp>
        <p className="max-w-[62ch] text-[0.875rem] text-pretty text-blekk-dempet">
          Fabrikkgang, restaurant, spa, butikk, båt, scene. Det finnes ikke ett
          oppsett som dekker alt — derfor står det en fase og et oppslag bak
          hver av dem.
        </p>
      </div>

      <Blarad className="mt-5" etikett="Bilder og klipp fra produksjonsdager">
        {VEGGEN.map((celle) => (
          <div
            key={celle.fil}
            style={{ aspectRatio: celle.format }}
            className="relative h-[11rem] shrink-0 overflow-hidden rounded-interaktiv bg-dempet sm:h-[14rem] lg:h-[17rem] lg:rounded-flate"
          >
            {/*
              `sizes` ER ET OVERSLAG, OG DET SKAL DET VÆRE.

              Bredden avhenger av formatet, som varierer per celle, så ett
              presist tall finnes ikke. 17 rem høyde ganger det bredeste
              formatet (16:9) gir rundt 30 rem; de smaleste cellene får da
              et bilde som er større enn nødvendig, og det er den billige
              feilen å gjøre. Motsatt vei ville gitt synlig uskarphet på de
              brede.
            */}
            <Medieflate
              medie={celle}
              sizes="(min-width: 1024px) 30rem, 20rem"
            />
          </div>
        ))}
      </Blarad>
    </section>
  );
}
