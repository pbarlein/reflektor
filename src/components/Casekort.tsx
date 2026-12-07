import Image from "next/image";
import Link from "next/link";

import type { Kundecase } from "@/content/caser";

/**
 * Ett kundecase som kort, med lenke til casesiden.
 *
 * TRUKKET UT AV /vart-arbeid 07.12.2026, da /om-oss skulle vise de samme to
 * casene. Alternativet var å skrive kortet av én gang til. Et kort som
 * finnes to steder, glir fra hverandre: den ene får en rettelse, den andre
 * står igjen med feilen, og ingen ser det før en kunde ser begge sidene.
 *
 * Markeringen er uendret fra /vart-arbeid. Begrunnelsene under er flyttet
 * hit sammen med koden de forklarer.
 *
 * KORTET BÆRER CASEN I MINIATYR: klipp, metadata, ingress og ÉTT tall.
 * Tallet er det som gjør kortet til et bevis i stedet for en lenke — og det
 * står med kildeforbehold på selve casesiden, dit kortet går.
 */
export function Casekort({ sak }: { sak: Kundecase }) {
  return (
    <Link
      href={`/vart-arbeid/${sak.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-flate border border-kant transition-colors hover:border-blekk-svak motion-reduce:transition-none"
    >
      {/*
        STILLBILDE, IKKE KLIPPETS PLAKAT. Kortene viste posterbildet fra
        videoen — en 540×960 JPEG hentet ut av et komprimert 9:16-klipp —
        strukket over en liggende ramme på 660 px. Det ga to synlige feil på
        én gang: oppskalert videokomprimering, og hoder kuttet av fordi et
        stående motiv ble sentrert i en liggende ramme.

        4:3 OG IKKE 16:10, og tallet er ikke valgt på øyemål. Begge
        kildebildene er 0,67 stående. To av dem side om side er 1,33 —
        nøyaktig 4:3 — og da kan Egon vise to motiver uten at noen av dem
        beskjæres i det hele tatt. Der det bare finnes ett bilde, fyller det
        rammen alene, og `fokus` avgjør hva som blir med.

        Fem utsnitt ble sammenlignet i faktisk visningsstørrelse — 16:10,
        3:2, 4:3, 5:4 og 4:5 — før valget.

        `sizes` er ikke pynt: uten den antar next/image full vindusbredde og
        serverer filer dobbelt så brede som kortet noen gang blir. En
        diptykhalvdel er halvparten igjen, og det står i verdien.
      */}
      <div className="relative flex aspect-[4/3] gap-px overflow-hidden bg-kant">
        {sak.kortbilder.map((bilde) => (
          <div key={bilde.fil} className="relative flex-1">
            <Image
              src={`/caser/${bilde.fil}.jpg`}
              alt={bilde.alt}
              fill
              sizes={
                sak.kortbilder.length > 1
                  ? "(min-width: 1024px) 20vw, 50vw"
                  : "(min-width: 1024px) 40vw, 100vw"
              }
              className="object-cover"
              style={bilde.fokus ? { objectPosition: bilde.fokus } : undefined}
            />
          </div>
        ))}
      </div>

      <div className="flex grow flex-col p-6 sm:p-8">
        <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-sans text-xs font-medium tracking-[0.08em] text-blekk-dempet uppercase">
          <span className="text-blekk">{sak.kunde}</span>
          <span aria-hidden className="text-blekk-svak">
            ·
          </span>
          <span>{sak.sektor}</span>
          <span aria-hidden className="text-blekk-svak">
            ·
          </span>
          <span>{sak.siden}</span>
        </p>

        {/*
          `display` OG IKKE BARE h3. Designsystemet gir display-serifen til
          h1 og h2; h3 er en underoverskrift i sans. Dette er strukturelt en
          h3 — seksjonen over har allerede sin h2 — men typografisk er den
          sidens nest største tekst. Uten klassen ble den 38 px Poppins ved
          siden av 48 px Instrument Serif, og det var den eneste store
          overskriften på siden som ikke matchet.

          `.display` er systemets egen utgang for akkurat dette, og står i
          overstyringer.css sammen med h1-regelen.
        */}
        <h3 className="display mt-4 text-2xl sm:text-3xl">
          <span className="underline decoration-transparent decoration-1 underline-offset-[0.25em] transition-colors group-hover:decoration-aksent motion-reduce:transition-none">
            {sak.h1}
          </span>
        </h3>

        <p className="mt-4 grow leading-relaxed text-pretty text-blekk-dempet">
          {sak.kortingress}
        </p>

        <p className="mt-7 flex items-baseline gap-3 border-t border-kant pt-5">
          <span className="font-[family-name:var(--font-display-serif)] text-3xl leading-none">
            {sak.korttall.verdi}
          </span>
          <span className="text-sm leading-snug text-pretty text-blekk-dempet">
            {sak.korttall.forklaring}
          </span>
        </p>
      </div>
    </Link>
  );
}
