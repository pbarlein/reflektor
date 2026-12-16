import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import test from "node:test";

import { ALLE_SPOR, FASER, KUNDEN, finnFase } from "../src/content/faser.ts";
import { KATEGORIER } from "../src/content/kategorier.ts";
import { MALER } from "../src/content/maler.ts";
import { OPPSKRIFTER } from "../src/content/oppskrifter.ts";
import { PROMPTER } from "../src/content/prompter.ts";
import { VEGGEN } from "../src/content/vegg.ts";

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

/**
 * ── MEDIA PÅ FASENE ────────────────────────────────────────────────────────
 *
 * Fasene fikk bilder 16.12.2026. Tre ting kan gå galt uten at noe krasjer,
 * og alle tre gir en side som ser ødelagt ut i stedet for nøktern:
 *
 *   1. En fase uten medie blir et hull i raden.
 *   2. En filsti som peker på noe som ikke finnes gir en tom ramme. Next
 *      serverer 404 for bildet og rendrer rammen likevel.
 *   3. To faser med samme bilde ødelegger hele poenget — raden skal kunne
 *      kjennes igjen uten å leses.
 *
 * Filene bor i hovedprosjektets /public og kopieres inn ved bygg av
 * `scripts/hent-medier.mts`. Testen sjekker KILDEN, ikke kopien: kopien
 * finnes ikke før `npm run build` har kjørt, og en test som avhenger av et
 * byggesteg feiler på en ren utsjekking.
 */
test("hver fase har et medie som finnes på disk", () => {
  const kilde = new URL("../../public/", import.meta.url);

  for (const f of ALLE_SPOR) {
    assert.ok(f.medie, `${f.id} mangler medie`);
    assert.ok(
      f.medie.alt.trim().length > 15,
      `${f.id} har en alt-tekst som er for kort til å beskrive noe`,
    );

    /*
     * Video forutsetter BEGGE filene: .mp4 spiller, .jpg er plakatbildet
     * som står mens klippet lastes og for den som har bedt om mindre
     * bevegelse. Mangler plakaten, blir flaten svart til klippet er nede.
     */
    const endelser = f.medie.type === "video" ? [".mp4", ".jpg"] : [".jpg"];
    for (const e of endelser) {
      const sti = new URL(f.medie.fil + e, kilde);
      assert.ok(
        existsSync(sti),
        `${f.id}: finner ikke ${f.medie.fil}${e} i hovedprosjektets /public`,
      );
    }
  }
});

test("ingen to faser deler samme bilde", () => {
  const filer = ALLE_SPOR.map((f) => f.medie.fil);
  assert.equal(
    new Set(filer).size,
    filer.length,
    `To faser peker på samme fil: ${filer.join(", ")}`,
  );
});

/**
 * Fasebildene er stillbilder, alle fem. Begrunnelsen står i
 * `src/content/faser.ts`: en miniatyr som viser den bildruten loopen
 * tilfeldigvis står på, kan ikke gjøre jobben sin, som er å gjøre raden
 * gjenkjennelig uten at man leser.
 *
 * Testen finnes fordi regelen ellers er usynlig. Et klipp i en fase ville
 * sett helt riktig ut i koden og vært feil på skjermen — og det var
 * nøyaktig slik feilen ble gjort første gang.
 */
test("fasene bruker stillbilder, ikke klipp", () => {
  for (const f of ALLE_SPOR) {
    assert.equal(
      f.medie.type,
      "bilde",
      `${f.id} har et klipp. Fasebilder skal være stillbilder — se faser.ts. ` +
        `Skal regelen endres, skal det være en beslutning, ikke en forglemmelse.`,
    );
  }
});

/**
 * Forsiden viser fasebildene og hele arbeidsveggen på samme skjerm. Samme
 * fil to steder der leser som at vi er tomme for materiale, og arkivet er
 * stort nok til at det aldri er nødvendig.
 */
test("ingen fil står både i en fase og i arbeidsveggen", () => {
  const iFaser = new Set(ALLE_SPOR.map((f) => f.medie.fil));
  const dobbelt = VEGGEN.filter((c) => iFaser.has(c.fil)).map((c) => c.fil);
  assert.deepEqual(
    dobbelt,
    [],
    `Disse står to steder på forsiden: ${dobbelt.join(", ")}`,
  );
});

/** Veggen skal heller ikke gjenta seg selv. */
test("arbeidsveggen har ingen gjengangere", () => {
  const filer = VEGGEN.map((c) => c.fil);
  assert.equal(new Set(filer).size, filer.length, "samme fil to ganger i veggen");
});

/** En vegg som peker på filer som ikke finnes, blir en rad med tomme hull. */
test("alt i arbeidsveggen finnes på disk", () => {
  const kilde = new URL("../../public/", import.meta.url);
  for (const c of VEGGEN) {
    for (const e of c.type === "video" ? [".mp4", ".jpg"] : [".jpg"]) {
      assert.ok(
        existsSync(new URL(c.fil + e, kilde)),
        `veggen: finner ikke ${c.fil}${e} i hovedprosjektets /public`,
      );
    }
  }
});
