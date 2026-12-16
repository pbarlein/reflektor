import { ALLE_SPOR, type Fase } from "@/content/faser";
import type { KategoriId } from "@/content/kategorier";
import { MALER } from "@/content/maler";
import { OPPSKRIFTER } from "@/content/oppskrifter";
import { PROMPTER } from "@/content/prompter";
import { RUBRIKKER } from "@/content/rubrikker";

import type { Mal } from "@/content/maltype";
import type { Oppskrift } from "@/content/oppskrifter";
import type { Prompt } from "@/content/prompter";
import type { Rubrikk } from "@/content/rubrikker";

/**
 * Henter alt som hører til én fase.
 *
 * ── HVORFOR DETTE IKKE LIGGER I `faser.ts` ────────────────────────────────
 *
 * `faser.ts` holder ryggraden og ingenting annet: fem spor og hvilke
 * kategorier og maler som hører til hvert. Den importerer bare en type.
 *
 * Avhengigheten går én vei, og det er ikke tilfeldig. Ryggraden er en
 * ERKLÆRING — den sier hva fasene er og hva som hører til dem. Henting er
 * et oppslag mot innholdet. Hadde erklæringen importert `maler.ts`,
 * `prompter.ts`, `oppskrifter.ts` og alle femti rubrikkene, måtte man lest
 * tusen linjer generatorinnhold for å finne ut hva fasene er.
 *
 * Filen her er den eneste som kjenner begge sider, og det er med vilje:
 * endres formen på innholdet, er det ett sted å se etter.
 *
 * ── MALENES REKKEFØLGE ER MALER.TS SIN, IKKE FASENS ───────────────────────
 *
 * Fasen lister slugger; her slås de opp mot `MALER` og sorteres slik de
 * står der. Det er redaksjonell rekkefølge, og den skal være den samme på
 * fasesiden som i dokumentvelgeren.
 */
export type Faseinnhold = {
  maler: readonly Mal[];
  prompter: readonly Prompt[];
  oppskrifter: readonly Oppskrift[];
  /** Oppslag i drift. Dette er det produsenten faktisk kan lese. */
  oppslag: readonly Rubrikk[];
};

export function faseinnhold(fase: Fase): Faseinnhold {
  const iFasen = new Set(fase.kategorier);
  const rubrikker = RUBRIKKER.filter((r) => iFasen.has(r.kategori));

  return {
    maler: MALER.filter((m) => fase.maler.includes(m.slug)),
    prompter: PROMPTER.filter((p) => p.spor === fase.id),
    oppskrifter: OPPSKRIFTER.filter((o) => o.spor === fase.id),
    oppslag: rubrikker.toSorted((a, b) => b.prioritet - a.prioritet),
  };
}

/**
 * Hvilken fase en kategori hører til.
 *
 * ── HVORFOR DEN TRENGS ────────────────────────────────────────────────────
 *
 * Et oppslag visste hvilken KATEGORI det lå i, men ikke hvilken FASE
 * kategorien hører til. På en side som er bygget rundt fire faser var det
 * et hull: man kunne komme fra «Opptak» til et oppslag, lese det, og så
 * ikke ha noen vei tilbake til fasen man kom fra — bare til forsiden.
 *
 * Oppslaget er dessuten det stedet man oftest lander fra søket, og da har
 * man ingen fase å huske. «Dette hører til Opptak» er svaret på et
 * spørsmål leseren faktisk har.
 *
 * ── TOTALITETEN ER ALLEREDE TESTET ────────────────────────────────────────
 *
 * `tests/faser.test.ts` krever at hver kategori hører til nøyaktig én fase.
 * Funksjonen kan derfor returnere `undefined` uten at det i praksis skjer —
 * typen sier det likevel, fordi en `!` her ville vært en påstand som bare
 * holder så lenge den testen står.
 */
export function fasenTil(kategori: KategoriId): Fase | undefined {
  return ALLE_SPOR.find((f) => f.kategorier.includes(kategori));
}
