import assert from "node:assert/strict";
import test from "node:test";

import { ALLE_SPOR, FASER, KUNDEN, finnFase } from "../src/content/faser.ts";
import { KATEGORIER } from "../src/content/kategorier.ts";
import { MALER } from "../src/content/maler.ts";
import { OPPSKRIFTER } from "../src/content/oppskrifter.ts";
import { PROMPTER } from "../src/content/prompter.ts";

/**
 * Fasene er en PROJEKSJON over kategoriene og malene, ikke en erstatning —
 * se `src/content/faser.ts`. En projeksjon har én farlig feilmodus: den kan
 * bli ufullstendig uten at noe krasjer.
 *
 * Legger noen til en kategori i oppslagene eller en mal i generatoren, og
 * glemmer å si hvilken fase den hører til, så forsvinner den bare. Den blir
 * ikke talt på forsiden, den dukker ikke opp på noen fasside, og
 * ingenting feiler. Siden later som den dekker alt.
 *
 * Disse testene gjør den feilen umulig å gjøre i stillhet.
 */

test("hver kategori hører til nøyaktig én fase", () => {
  const plassert = ALLE_SPOR.flatMap((f) => f.kategorier);

  for (const k of KATEGORIER) {
    const antall = plassert.filter((id) => id === k.id).length;
    assert.equal(
      antall,
      1,
      `kategorien «${k.navn}» (${k.id}) er plassert ${antall} ganger i faser.ts — skal være nøyaktig 1`,
    );
  }

  // Og motsatt vei: ingen fase peker på en kategori som ikke finnes.
  const finnes = new Set(KATEGORIER.map((k) => k.id));
  for (const id of plassert) {
    assert.ok(finnes.has(id), `faser.ts peker på ukjent kategori: ${id}`);
  }
});

test("hver mal hører til nøyaktig én fase", () => {
  const plassert = ALLE_SPOR.flatMap((f) => f.maler);

  for (const m of MALER) {
    const antall = plassert.filter((slug) => slug === m.slug).length;
    assert.equal(
      antall,
      1,
      `malen «${m.navn}» (${m.slug}) er plassert ${antall} ganger i faser.ts — skal være nøyaktig 1`,
    );
  }

  const finnes = new Set(MALER.map((m) => m.slug));
  for (const slug of plassert) {
    assert.ok(finnes.has(slug), `faser.ts peker på ukjent mal: ${slug}`);
  }
});

test("hver prompt og oppskrift peker på et spor som finnes", () => {
  const spor = new Set(ALLE_SPOR.map((f) => f.id));

  for (const p of PROMPTER) {
    assert.ok(
      spor.has(p.spor),
      `prompten ${p.slug} har ukjent spor: ${p.spor}`,
    );
  }
  for (const o of OPPSKRIFTER) {
    assert.ok(
      spor.has(o.spor),
      `oppskriften ${o.slug} har ukjent spor: ${o.spor}`,
    );
  }
});

test("sporene har unike id-er, og bare de fire fasene er nummerert", () => {
  const sett = new Set<string>();
  for (const f of ALLE_SPOR) {
    assert.ok(!sett.has(f.id), `${f.id} finnes to ganger`);
    sett.add(f.id);
    assert.match(f.id, /^[a-z-]+$/, `${f.id} er ikke URL-vennlig`);
  }

  /*
   * Nummeret bærer rekkefølgen på forsiden. Et hull eller et duplikat ville
   * gitt «Fase 2 av 4» to steder, og det leses som en feil i siden.
   */
  assert.deepEqual(
    FASER.map((f) => f.nr),
    [1, 2, 3, 4],
    "de fire fasene skal være nummerert 1–4 i rekkefølge",
  );

  // «Kunden» står på tvers og har bevisst ingen plass i rekkefølgen.
  assert.equal(KUNDEN.nr, undefined, "kunden skal ikke ha et fasenummer");
});

test("finnFase svarer på alle sporene, og bare på dem", () => {
  for (const f of ALLE_SPOR) {
    assert.equal(finnFase(f.id)?.navn, f.navn);
  }
  assert.equal(finnFase("redigering"), undefined, "kategori er ikke et spor");
  assert.equal(finnFase(""), undefined);
});
