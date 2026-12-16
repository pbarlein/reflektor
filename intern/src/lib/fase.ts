import type { Fase } from "@/content/faser";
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
  /**
   * Oppslag som er skrevet men ikke godkjent ennå.
   *
   * Tallet står på fasesiden fordi det er Magnes kø, ikke en feil. En
   * produsent som ser «2 i drift» på en fase med fem skrevne tekster, skal
   * vite at de tre andre finnes og venter på noen — ikke tro at faget er
   * tynt dekket.
   */
  tilGjennomgang: number;
};

export function faseinnhold(fase: Fase): Faseinnhold {
  const iFasen = new Set(fase.kategorier);
  const rubrikker = RUBRIKKER.filter((r) => iFasen.has(r.kategori));

  return {
    maler: MALER.filter((m) => fase.maler.includes(m.slug)),
    prompter: PROMPTER.filter((p) => p.spor === fase.id),
    oppskrifter: OPPSKRIFTER.filter((o) => o.spor === fase.id),
    oppslag: rubrikker
      .filter((r) => r.status === "lansert")
      .toSorted((a, b) => b.prioritet - a.prioritet),
    tilGjennomgang: rubrikker.filter((r) => r.status === "gjennomgang").length,
  };
}
