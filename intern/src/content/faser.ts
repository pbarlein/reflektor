import type { KategoriId } from "./kategorier.ts";

/**
 * Fasene: ryggraden i siden.
 *
 * ── HVORFOR DENNE FILEN FINNES ────────────────────────────────────────────
 *
 * Bestilt, ordrett: siden skal være «fasiten på hvordan innholdsprodusenter
 * best mulig jobber med planlegging, produksjon og publisering», og den
 * skal spare tid på «planlegging, opptak og etterarbeid».
 *
 * Det er fire ord, og de er produsentens egne. De er ryggraden her.
 *
 * ── DEN SOM BYGGET DETTE, FANT TO TAKSONOMIER FRA FØR ─────────────────────
 *
 * `kategorier.ts` har åtte kategorier for oppslagene, hvorav fem er
 * produksjonsfaser: research, planlegging, opptak, redigering, publisering.
 * `maltype.ts` har tre faser for dokumentene: før, på og etter opptak.
 *
 * Begge er riktige for sitt formål. Dokumentvelgeren skal svare på «når
 * lager jeg dette», og tre bolker gjør det raskere enn fem. Oppslagene har
 * femti tekster fordelt på åtte kategorier, og de skal ikke flyttes.
 *
 * AGENTS.md er tydelig på at samme sak ikke skal stå to steder med to svar.
 * Men å tvinge begge inn i én liste ville gjort dokumentvelgeren verre —
 * seks dokumenter fordelt på fem faser blir en skjev liste med en tom bolk.
 *
 * Løsningen er at dette ER EN PROJEKSJON, IKKE EN ERSTATNING. Fasene eier
 * ingenting. De peker på kategorier og maler som bor der de bor. En
 * kategori flyttes ikke, en mal får ikke et nytt felt — de blir plassert,
 * her, ett sted.
 *
 * ── HVORFOR DET IKKE KAN GLI FRA HVERANDRE ────────────────────────────────
 *
 * `tests/faser.test.ts` krever at HVER kategori og HVER mal er plassert
 * nøyaktig én gang. Legger noen til en kategori eller en mal uten å si
 * hvilken fase den hører til, feiler testene. Det er hele poenget: en
 * projeksjon som kan bli ufullstendig i stillhet, er verre enn to
 * taksonomier, fordi da later den som den dekker alt.
 *
 * ── «KUNDEN» ER IKKE EN FEMTE FASE ────────────────────────────────────────
 *
 * Den står på tvers, og det er ikke en nødløsning for det som ble til
 * overs. Målet med hele omleggingen er mer tid til kundekontakt og
 * kreativt arbeid. Kundearbeidet er det fasene frigjør tid TIL — ikke et
 * steg mellom opptak og publisering.
 *
 * Den har samme form som de fire, så en liste kan ta alle fem. `nr` er
 * utelatt, fordi den ikke har en plass i rekkefølgen.
 */

export type Spor =
  | "planlegging"
  | "opptak"
  | "etterarbeid"
  | "publisering"
  | "kunden";

export type Fase = {
  id: Spor;
  /** Plass i rekkefølgen. Utelatt på «kunden», som står på tvers. */
  nr?: number;
  navn: string;
  /**
   * Spørsmålet fasen svarer på, med produsentens ord.
   *
   * Står over navnet på forsiden. «Planlegging» alene sier ingenting til
   * den som er ny; «Hva skal vi filme, og hva trenger vi fra kunden?» sier
   * hva man finner bak.
   */
  svarer: string;
  /** Én setning: hva fasen er, og hvor den slutter. */
  hva: string;
  /** Kategoriene i oppslagene som hører til. Se totalitetstesten. */
  kategorier: readonly KategoriId[];
  /** Slugger til malene som lages i fasen. Se totalitetstesten. */
  maler: readonly string[];
};

/**
 * De fire fasene, i den rekkefølgen de skjer.
 *
 * ── «ETTERARBEID» OG IKKE «REDIGERING» ────────────────────────────────────
 *
 * Kategorien i oppslagene heter «Redigeringsfasen», og den beholder
 * navnet. Fasen heter etterarbeid fordi det er ordet i mandatet — Magne
 * skal helautomatisere etterarbeidet — og fordi den rommer mer enn klipp:
 * eksport, navngiving, leveransepakking, teksting. Det er nettopp den
 * delen som skal bort fra mennesker.
 */
export const FASER: readonly Fase[] = [
  {
    id: "planlegging",
    nr: 1,
    navn: "Planlegging",
    svarer: "Hva skal vi filme, og hva trenger vi fra kunden?",
    hva: "Fra oppstartsmøtet til en opptaksklar plan. Slutter når produksjonsplanen er sendt og befaringen er gjort.",
    kategorier: ["research", "planlegging"],
    maler: ["produksjonsplan", "befaringsnotat"],
  },
  {
    id: "opptak",
    nr: 2,
    navn: "Opptak",
    svarer: "Hva må sitte på dagen, som ikke kan rettes etterpå?",
    hva: "Produksjonsdagen. Her ligger feilene som koster mest, fordi de ikke lar seg fikse i etterkant.",
    kategorier: ["opptak"],
    maler: ["samtykke-film-og-bilde"],
  },
  {
    id: "etterarbeid",
    nr: 3,
    navn: "Etterarbeid",
    svarer: "Hvordan slipper jeg å gjøre dette manuelt?",
    hva: "Klipp, lyd, teksting, eksport og pakking av leveransen. Fasen med mest repetisjon, og derfor mest å hente.",
    kategorier: ["redigering"],
    maler: ["leveranseoversikt"],
  },
  {
    id: "publisering",
    nr: 4,
    navn: "Publisering",
    svarer: "Hva går ut, når, og med hvilken tekst?",
    hva: "Rytmen gjennom måneden, bildetekstene og krysspubliseringen. To poster i uka, hele året.",
    kategorier: ["publisering"],
    maler: ["publiseringsplan"],
  },
];

/**
 * Kundearbeidet, som går gjennom alle fire.
 *
 * Her ligger også «Standarden» og «Reflektor sin markedsposisjon»: hva som
 * aldri går ut av huset, og hva vi faktisk selger. Begge er ting en
 * produsent trenger i en kundesamtale, ikke i en fase.
 */
export const KUNDEN: Fase = {
  id: "kunden",
  navn: "Kunden",
  svarer: "Hva sier jeg, og hva lover jeg ikke?",
  hva: "Møtene, forventningene og de vanskelige beskjedene — og hva huset står for når noen spør.",
  kategorier: ["kunde", "standard", "posisjon"],
  maler: ["oppsummering-kundemote"],
};

/** Alle fem sporene. Brukes av totalitetstesten og av oppslagsfunksjonene. */
export const ALLE_SPOR: readonly Fase[] = [...FASER, KUNDEN];

export function finnFase(id: string): Fase | undefined {
  return ALLE_SPOR.find((f) => f.id === id);
}
