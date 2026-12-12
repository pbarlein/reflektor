/**
 * Oppskriftene: det maskinen gjør i stedet for deg.
 *
 * ── HVER OPPSKRIFT MÅ SI HVA DEN FJERNER ──────────────────────────────────
 *
 * `fjerner` og `timer` er påkrevd, ikke valgfritt. Det er regelen som
 * holder listen ren: en oppskrift uten et tall er en forklaring, og
 * forklaringer hører hjemme i oppslagene.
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
  /** Programmet den kjører i. Vises som merkelapp. */
  verktoy: string;
  niva: Niva;
  /** Hva den tar bort, konkret og tellbart. */
  fjerner: string;
  /** Spart tid per produsent per måned. Målt, ikke antatt. */
  timer: number;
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
 * TOM MED VILJE. Ingen av dem er bygget ennå, og en liste med oppdiktede
 * tidsbesparelser ville gjort den eneste tallkolonnen på siden til fiksjon.
 * Den første som skal bygges er eksport av alle fire formater fra Resolve
 * — se docs/internsiden-retning.md.
 */
export const OPPSKRIFTER: readonly Oppskrift[] = [];

/** Sum spart tid. Null så lenge listen er tom, og det skal den vise. */
export function sparteTimer(): number {
  return OPPSKRIFTER.reduce((sum, o) => sum + o.timer, 0);
}
