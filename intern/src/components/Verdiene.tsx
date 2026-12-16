import { VERDIORDENE, VERDISETNINGEN } from "@/content/verdier";

/**
 * Verdibåndet øverst på forsiden.
 *
 * ── FRA TRE PUNKTER TIL ÉN SETNING, 16.12.2026 ────────────────────────────
 *
 * Bestilt om. Begrunnelsen for selve teksten står i `src/content/verdier.ts`
 * — her står bare hvordan den er satt.
 *
 * ── ROLIG, FORDI DEN SKAL STÅ DER HVER DAG ────────────────────────────────
 *
 * Ingen boks, ingen bakgrunnsflate, ingen ikoner. Den oransje streken er
 * den samme som står over dokumenttypen i arkhodet, så båndet er husets
 * eget formspråk og ikke et element til. Et verdibånd man ser hver eneste
 * dag blir tapet hvis det roper.
 *
 * ── DE TRE ORDENE LØFTES, RESTEN DEMPES ───────────────────────────────────
 *
 * Satt i én vekt ble setningen en grå linje man slutter å se etter to
 * dager. Satt helt i display-serif ble den en overskrift som konkurrerte
 * med sidens egen H1 rett under.
 *
 * Løsningen er vektkontrast inne i setningen: «Vi er alltid» og bindeordene
 * står dempet, og de tre verdiordene står i blekk. Da leses setningen som
 * en setning, men de tre ordene er fortsatt det øyet plukker opp — altså
 * begge deler av det den gamle punktlisten og den nye setningen hver for
 * seg kunne gi.
 *
 * Teksten splittes PÅ ORDENE FRA INNHOLDSFILEN, ikke på håndskrevne
 * indekser. Skrives setningen om uten at ordene oppdateres, fanger
 * `tests/verdier.test.ts` det. Et stille tap av utheving ville ellers vært
 * usynlig i kodegjennomgang.
 */
export function Verdiene() {
  return (
    <section
      aria-label="Våre verdier"
      className="flex items-center gap-4 border-b border-kant py-6 sm:gap-5 sm:py-7"
    >
      <span
        aria-hidden
        className="block h-[2px] w-7 shrink-0 rounded-full bg-aksent sm:w-9"
      />
      <p className="display text-[1.0625rem] leading-snug text-pretty text-blekk-dempet sm:text-[1.3125rem]">
        {deler(VERDISETNINGEN, VERDIORDENE).map((d, i) =>
          d.uthevet ? (
            <strong key={i} className="font-normal text-blekk">
              {d.tekst}
            </strong>
          ) : (
            <span key={i}>{d.tekst}</span>
          ),
        )}
      </p>
    </section>
  );
}

/**
 * Deler setningen i biter, der hver bit vet om den skal løftes.
 *
 * Ordene søkes opp i den rekkefølgen de står i setningen, ikke i den
 * rekkefølgen de står i listen. Da spiller det ingen rolle om noen
 * omorganiserer listen, og et ord som ikke finnes hopper den bare over i
 * stedet for å kaste — en manglende utheving skal ikke gi hvit skjerm på
 * forsiden. At ordet mangler, er testens jobb å oppdage, ikke brukerens.
 */
function deler(
  setning: string,
  ord: readonly string[],
): { tekst: string; uthevet: boolean }[] {
  const treff = ord
    .map((o) => ({ o, i: setning.indexOf(o) }))
    .filter((t) => t.i >= 0)
    .sort((a, b) => a.i - b.i);

  const ut: { tekst: string; uthevet: boolean }[] = [];
  let pos = 0;

  for (const t of treff) {
    // Overlappende treff hoppes over: «forberedte» inni «godt forberedte»
    // ville ellers gitt en bit med negativ lengde.
    if (t.i < pos) continue;
    if (t.i > pos) ut.push({ tekst: setning.slice(pos, t.i), uthevet: false });
    ut.push({ tekst: t.o, uthevet: true });
    pos = t.i + t.o.length;
  }

  if (pos < setning.length) {
    ut.push({ tekst: setning.slice(pos), uthevet: false });
  }

  return ut;
}
