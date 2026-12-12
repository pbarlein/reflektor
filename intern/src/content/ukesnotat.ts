/**
 * Magnes ukesnotat.
 *
 * ── HVORFOR DETTE ER FØRSTE SEKSJON PÅ FORSIDEN ───────────────────────────
 *
 * Evidensen i docs/internsiden-retning.md: en sjekkliste alle krysser av
 * uten at noen ser på den, endrer ingenting (Ontario, 101 sykehus, 215 000
 * inngrep, null effekt ved 99–100 % etterlevelse). Det som bar effekten i
 * WHO-studien var menneskene rundt den.
 *
 * Mandagsgjennomgangen er den mekanismen. Notatet er den gjort synlig for
 * de som ikke var i rommet, og for den som leser det på torsdag.
 *
 * ── ÉN TING, IKKE EN OPPSUMMERING ─────────────────────────────────────────
 *
 * Feltet heter `ting` i entall med vilje. Et ukesnotat som dekker fem
 * punkter blir en referatside, og en referatside leses ikke. Er det fem
 * ting å si, hører fire av dem hjemme som oppskrift, prompt eller oppslag.
 *
 * ── TALLET ER VALGFRITT, OG DET SKAL STÅ TOMT NÅR DET IKKE ER MÅLT ────────
 *
 * `fra` og `til` tegner «38 → 0». Et oppdiktet tall her er verre enn ingen
 * tall: det er den eneste påstanden på forsiden som ser ut som en måling.
 */
export type Ukesnotat = {
  /** Hvem som skrev det. Initialen vises i merket. */
  fra: string;
  /** ISO-dato for mandagen notatet hører til. */
  dato: string;
  tittel: string;
  tekst: string;
  /** Lenke til oppskriften, prompten eller oppslaget notatet handler om. */
  lenke?: { tekst: string; sti: string };
  /** Målt endring. Utelat begge når ingenting er målt. */
  tall?: { for: string; etter: string; hva: string };
};

/**
 * Notatet som står nå. Erstattes hver mandag.
 *
 * `null` er en gyldig tilstand og ikke en feil — se tomtilstanden på
 * forsiden. Bedre en ærlig tom plass enn et gammelt notat som later som
 * det er denne ukas.
 */
export const UKESNOTAT: Ukesnotat | null = null;
