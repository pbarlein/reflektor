import type { Rubrikk } from "@/content/rubrikktype";

/**
 * Markøren som skiller fagutkast fra vedtatt praksis.
 *
 * DETTE ER DEN VIKTIGSTE KOMPONENTEN I PROSJEKTET. Innholdet i huben er
 * instrukser folk FØLGER — på en produksjonsdag, hos en kunde, med kameraet
 * i hånda. Et utkast som leses som rutine, er dyrere enn et utkast som ikke
 * leses i det hele tatt.
 *
 * Derfor:
 *
 * - Den er ALDRI valgfri. Hvert kort og hver rubrikkside viser tilstanden.
 * - Ugodkjent får den sterkeste fargen på siden. Godkjent er nedtonet —
 *   det normale skal ikke rope.
 * - Teksten sier det samme som fargen. En markør som kun finnes som farge,
 *   finnes ikke for den som ikke ser farge.
 */
export function Godkjentmerke({
  godkjent,
  stor = false,
}: {
  godkjent: boolean;
  stor?: boolean;
}) {
  const grad = stor ? "text-xs px-2.5 py-1" : "text-[0.6875rem] px-2 py-0.5";

  if (godkjent) {
    return (
      <span
        className={`inline-flex items-center gap-1.5 rounded-full border border-kant font-sans font-medium tracking-[0.06em] text-blekk-dempet uppercase ${grad}`}
      >
        <span aria-hidden className="size-1.5 rounded-full bg-blekk-dempet" />
        Godkjent
      </span>
    );
  }

  /*
    ── RING OG IKKE FYLL (rettet 16.12.2026) ──────────────────────────────

    Merket hadde `bg-[color:var(--varsel-flate)]`, altså den samme
    halvgjennomsiktige rødtonen som `Godkjentbanner` legger på BOKSEN merket
    står inni. Tonen ble dermed lagt på to ganger over hverandre.

    Resultatet var målbart: axe fant #B3341A på #ECD7D0, som er 4,44 — rett
    under AA-kravet på 4,5. Og det er nettopp dette elementet kommentaren
    øverst sier ikke får være vanskelig å lese: markøren som skiller et
    fagutkast fra vedtatt praksis.

    Å mørkne teksten ville fjernet symptomet og latt årsaken stå. Fyllet er
    fjernet i stedet, og merket har fått en ring — slik det godkjente
    merket over alltid har hatt. Da kan ikke tonen stables uansett hvor
    merket plasseres:

      på bone      5,59      på hvitt kort  6,14
      på dempet    5,08      i varselboksen 4,97

    De to variantene har nå samme form — ring, prikk, tekst — og skiller
    seg bare i farge. Det var en forskjell som aldri hadde noen begrunnelse.
  */
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border border-[color:var(--varsel-kant)] font-sans font-medium tracking-[0.06em] text-varsel uppercase ${grad}`}
    >
      <span aria-hidden className="size-1.5 rounded-full bg-varsel" />
      Utkast
    </span>
  );
}

/**
 * Den fulle forklaringen, øverst på en rubrikkside. Merket alene sier
 * TILSTANDEN; dette sier hva leseren skal gjøre med den.
 */
export function Godkjentbanner({ rubrikk }: { rubrikk: Rubrikk }) {
  if (rubrikk.godkjent) {
    return (
      <div className="rounded-flate border border-kant bg-kort px-5 py-4">
        <Godkjentmerke godkjent stor />
        <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-blekk-dempet">
          {rubrikk.kilde ??
            "Innholdet er kvalitetssikret og kan følges som det står."}
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-flate border border-[color:var(--varsel-kant)] bg-[color:var(--varsel-flate)] px-5 py-4">
      <Godkjentmerke godkjent={false} stor />
      <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-blekk">
        Dette er et <strong className="font-medium">fagutkast</strong>. Det
        bygger på kildene nederst, men det er ikke vedtatt av Reflektor. Bruk
        det som utgangspunkt, ikke som fasit.
      </p>
      <p className="mt-2 text-[0.875rem] leading-relaxed text-blekk-dempet">
        Må kvalitetssikres av:{" "}
        <span className="font-medium text-blekk">{rubrikk.ansvarlig}</span>
      </p>
    </div>
  );
}
