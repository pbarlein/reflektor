/**
 * Innholdslaget (brief 8.2, LÅST).
 *
 * All copy ligger i typede innholdsfiler atskilt fra komponenter – én fil per
 * side, med slot-ID-ene fra kapittel 6 som nøkler. Grunnen er at Pål skal kunne
 * endre tekst uten å røre kode, og at manglende tekst fanges automatisk.
 *
 * Manglende copy skrives som TBD(...) – aldri som plassholdertekst som kan bli
 * stående ved en feil.
 */

export type Slot = {
  /** null betyr ikke levert. Fanges av content:check. */
  verdi: string | null;
  /** Maks tegn. Håndhever designets tekstlengder uten diskusjon per gang. */
  maksTegn?: number;
  /** Maks ord. Brukes der briefen sier «maks 8 ord». */
  maksOrd?: number;
  /** Hvilket spørsmål slotten besvarer. Følger med i copy-forespørselen. */
  jobb?: string;
  /**
   * Fraser i `verdi` som skal stå uthevet. Bestilt av Pål 22.12.2026:
   * «highlight ordene/setningene som har mest salgsutløsende effekt
   * permanent». Han ba om merkevareoransjen; den ble prøvd og tatt bort
   * igjen samme dag — se `.uthevet` i globals.css. Uthevingen er nå
   * halvfet skrift i full tekstfarge.
   *
   * Listen ligger HER og ikke i komponenten, fordi hvilke ord som selger er
   * en innholdsavgjørelse. Komponenten vet bare hvordan uthevingen ser ut.
   *
   * Hver frase må forekomme NØYAKTIG ÉN gang i `verdi`. Ellers ville en
   * senere omskriving av copyen kunne fjerne uthevingen i stillhet.
   * `tests/utheving.test.ts` feiler hvis en frase mangler eller går igjen.
   */
  uthev?: string[];
};

export type Seksjon = {
  nr: number;
  navn: string;
  /** Jobben seksjonen gjør – ikke bare hva den heter (brief 9.3). */
  jobb: string;
  slots: Record<string, Slot>;
};

export type Side = {
  sti: string;
  /** Avatarnummer fra kapittel 5. */
  avatar?: string;
  /** Spørsmålet siden må besvare. */
  spørsmål?: string;
  /** Søkeord som må inn, med hvor de skal stå. */
  søkeord?: string[];
  /**
   * true = siden skal kunne gå til produksjon. content:check feiler da på
   * én eneste manglende slot. Sett aldri true før copy faktisk er godkjent.
   */
  ready: boolean;
  seksjoner: Seksjon[];
};

/** Copy som ikke er levert ennå. */
export function TBD(opts: Omit<Slot, "verdi"> = {}): Slot {
  return { verdi: null, ...opts };
}

/** Godkjent copy fra Pål. */
export function tekst(verdi: string, opts: Omit<Slot, "verdi"> = {}): Slot {
  return { verdi, ...opts };
}

/**
 * OPPSLAG I INNHOLDSLAGET. Flyttet hit fra components/Slot.tsx 27.09.2026.
 *
 * De er rene funksjoner over `Side`, uten JSX, og hører derfor i innholds-
 * laget de leser. Den praktiske grunnen: `content/faq.ts` trenger
 * `slotsISeksjon`, og så lenge den lå i en .tsx importerte innholdslaget en
 * React-komponent — noe `node --test` ikke kan laste, fordi node stripper
 * typer men ikke JSX. Slot.tsx re-eksporterer dem, så alle kallsteder står.
 */
export function finnSlot(side: Side, id: string): Slot | undefined {
  for (const seksjon of side.seksjoner) {
    const treff = seksjon.slots[id];
    if (treff) return treff;
  }
  return undefined;
}

export function hentTekst(side: Side, id: string): string | null {
  return finnSlot(side, id)?.verdi ?? null;
}

/** Alle slots i en seksjon, i rekkefølge. Til lister og rutenett. */
export function slotsISeksjon(side: Side, nr: number) {
  const seksjon = side.seksjoner.find((s) => s.nr === nr);
  if (!seksjon) return [];
  return Object.entries(seksjon.slots).map(([id, slot]) => ({ id, ...slot }));
}

/**
 * DELER EN TEKST I BITER FOR UTHEVING.
 *
 * Ren funksjon uten JSX, slik at den kan testes med `node --test`. JSX-en
 * ligger i `components/Slot.tsx`.
 *
 * Fraser som overlapper hverandre er en feil i innholdet, ikke noe denne
 * funksjonen skal gjette seg rundt: den første frasen i listen vinner, og
 * testen fanger tilfellet.
 */
export function delMedUtheving(
  verdi: string,
  fraser?: string[],
): { tekst: string; uthevet: boolean }[] {
  if (!fraser || fraser.length === 0) return [{ tekst: verdi, uthevet: false }];

  const treff: { fra: number; til: number }[] = [];
  for (const frase of fraser) {
    const fra = verdi.indexOf(frase);
    if (fra === -1) continue;
    const til = fra + frase.length;
    if (treff.some((t) => fra < t.til && til > t.fra)) continue;
    treff.push({ fra, til });
  }
  treff.sort((a, b) => a.fra - b.fra);

  const biter: { tekst: string; uthevet: boolean }[] = [];
  let i = 0;
  for (const t of treff) {
    if (t.fra > i) biter.push({ tekst: verdi.slice(i, t.fra), uthevet: false });
    biter.push({ tekst: verdi.slice(t.fra, t.til), uthevet: true });
    i = t.til;
  }
  if (i < verdi.length) biter.push({ tekst: verdi.slice(i), uthevet: false });
  return biter;
}
