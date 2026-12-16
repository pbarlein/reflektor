import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";

/**
 * Versaletiketten skal finnes ÉTT sted.
 *
 * ── HVORFOR DENNE TESTEN ER VERDT Å HA ────────────────────────────────────
 *
 * Oppskriften sto skrevet ut tjueni ganger i sytten filer før 16.12.2026.
 * Ingen av kopiene var feil hver for seg; de hadde bare drevet fra
 * hverandre — ni i én grad, tre i en annen, to med feil vekt.
 *
 * Det er en feilmodus som ikke kan fanges av en typesjekk, en linter eller
 * et skjermbilde, fordi hver enkelt kopi ser riktig ut. Den fanges bare av
 * å telle dem.
 *
 * Testen leser KILDEKODEN som tekst. Det er uvanlig, og det er med vilje:
 * regelen den håndhever er en regel om hvordan koden skrives, ikke om hva
 * den gjør.
 *
 * ── UNNTAKENE ER NAVNGITT, IKKE MØNSTERMATCHET ────────────────────────────
 *
 * Tre filer får bruke oppskriften direkte, og hver av dem har en grunn som
 * står i filen:
 *
 *   Merkelapp.tsx  — den ER oppskriften
 *   Fasesti.tsx    — etiketten skifter farge med `group-hover`
 *   Ark.tsx        — utskriftsarket måler i punkter, ikke rem
 *   Logo.tsx       — ordmerket, en del av logoen og ikke en etikett
 *
 * Listen står her og ikke som en regel om mapper. Kommer det et femte
 * unntak, skal noen måtte skrive det ned.
 */

const UNNTAK = new Set([
  "Merkelapp.tsx",
  "Fasesti.tsx",
  "Ark.tsx",
  "Logo.tsx",
]);

/** Alle .tsx-filer under src/, rekursivt. */
function kildefiler(mappe: string): string[] {
  return readdirSync(mappe, { withFileTypes: true }).flatMap((d) => {
    const sti = join(mappe, d.name);
    if (d.isDirectory()) return kildefiler(sti);
    return d.name.endsWith(".tsx") ? [sti] : [];
  });
}

test("versaletiketten skrives ikke på frihånd utenom unntakene", () => {
  const syndere: string[] = [];

  for (const sti of kildefiler("src")) {
    const fil = sti.split("/").pop()!;
    if (UNNTAK.has(fil)) continue;

    const tekst = readFileSync(sti, "utf8");
    // Kommentarer teller ikke: de SKAL kunne sitere oppskriften.
    const kode = tekst.replace(/\/\*[\s\S]*?\*\//g, "");

    for (const sporing of ["tracking-[0.12em]", "tracking-[0.08em]"]) {
      if (kode.includes(sporing)) syndere.push(`${sti}: ${sporing}`);
    }
  }

  assert.deepEqual(
    syndere,
    [],
    "Bruk <Merkelapp> i stedet for å skrive oppskriften på nytt. " +
      "Trengs et nytt unntak, skal det inn i UNNTAK med en begrunnelse " +
      `i filen. Funnet:\n${syndere.join("\n")}`,
  );
});

test("unntakslisten inneholder ingen filer som ikke finnes", () => {
  const finnes = new Set(kildefiler("src").map((s) => s.split("/").pop()!));

  for (const fil of UNNTAK) {
    assert.ok(
      finnes.has(fil),
      `${fil} står som unntak, men finnes ikke lenger. ` +
        "En unntaksliste som råtner, slutter å bety noe.",
    );
  }
});
