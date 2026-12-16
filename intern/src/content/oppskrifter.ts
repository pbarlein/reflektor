import type { Spor } from "./faser.ts";

/**
 * Oppskriftene: det maskinen gjør i stedet for deg.
 *
 * ── HVER OPPSKRIFT MÅ SI HVA DEN FJERNER ──────────────────────────────────
 *
 * `fjerner` er påkrevd. Det er regelen som holder listen ren: en oppskrift
 * som ikke kan si hva den tar bort, er en forklaring, og forklaringer hører
 * hjemme i oppslagene.
 *
 * ── TIDSKOLONNEN ER FJERNET (16.12.2026) ──────────────────────────────────
 *
 * Det sto et `timer`-felt her, og spart tid var hele organiseringsprinsippet
 * på siden. Det er borte, bestilt.
 *
 * Grunnen er at tallet krevde at noen tok tiden før en oppskrift kunne
 * listes — og den friksjonen er nøyaktig det som gjør at ting IKKE blir
 * lagt inn. `fjerner` gjør allerede den viktige jobben: den tvinger fram
 * spørsmålet «hva tar denne bort?». Timetallet gjorde ikke mer enn det, og
 * kostet en stoppeklokke.
 *
 * Målet er ikke en spart-tid-statistikk. Det er at hver produsent skal
 * kunne ha åtte faste kunder uten for mye stress og uferdige oppgaver.
 *
 * ── TO NIVÅER, OG FORSKJELLEN ER ÆRLIG ────────────────────────────────────
 *
 * Researchen 11.12.2026 var tydelig: automatisering i dag er deterministisk
 * — bruk en kjent stil eller handling, batch, varianter, render. Mennesket
 * beholder valg av tagninger, look, unntak og godkjenning.
 *
 * «selv» betyr at du starter den og går fra maskinen. «delvis» betyr at et
 * menneske må ta ett valg først. Å kalle en delvis oppskrift for «selv» er
 * den ene løgnen som gjør at folk slutter å stole på listen.
 */
export type Niva = "selv" | "delvis";

export type Oppskrift = {
  slug: string;
  tittel: string;
  /**
   * Fasen oppskriften hører til.
   *
   * Samme grunn som på promptene: en oppskrift finnes for å bli brukt midt
   * i et arbeid, ikke for å bli funnet i en katalog. Tyngdepunktet kommer
   * til å ligge på «etterarbeid» — det er fasen med mest repetisjon og
   * færrest skjønnsvalg — men feltet er påkrevd for alle, så ingen
   * oppskrift blir liggende utenfor der den skal brukes.
   */
  spor: Spor;
  /** Programmet den kjører i. Vises som merkelapp. */
  verktoy: string;
  niva: Niva;
  /** Hva den tar bort, konkret og tellbart. */
  fjerner: string;
  /** Én til to setninger. Hva den gjør, ikke hvordan. */
  kort: string;
};

export const NIVANAVN: Record<Niva, string> = {
  selv: "Kjører selv",
  delvis: "Du starter, maskinen fullfører",
};

/**
 * Oppskriftene som finnes.
 *
 * TOM MED VILJE. Ingen av dem er bygget ennå. Den første som står for tur
 * er eksport av flere formater fra Resolve — se docs/internsiden-retning.md.
 */
export const OPPSKRIFTER: readonly Oppskrift[] = [];
