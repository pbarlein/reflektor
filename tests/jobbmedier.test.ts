import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import { jobb } from "@/content/jobb.ts";
import { jobblogoer } from "@/content/logoer.ts";

/**
 * Galleriet på /jobb, lagt til 09.12.2026.
 *
 * Siden var ren tekst fram til da. Bestillingen var «sett mye større preg
 * på jobbsøknadssiden med videoeksempler og bilder», og leseren er en
 * innholdsprodusent: den ene leseren som merker at en visuell arbeidsgiver
 * ber henne ta arbeidet på ordet.
 *
 * AT FILENE FINNES, sjekkes av scripts/lenkesjekk.ts. Her står reglene som
 * ikke er en fil: navngiving, alt-tekst og formatblandingen.
 */

test("ingen kundenavn står skrevet i galleriet", () => {
  /*
   * REGELEN ER ELDRE ENN SIDEN. `kunde: null` i reels.ts betyr «ikke
   * godkjent for navngiving», og Pål godkjenner hvert navn eksplisitt.
   * Et navn kan ikke gjettes, og et galleri med elleve bildetekster er
   * nettopp der elleve gjetninger ville sneket seg inn.
   *
   * Merker som er SYNLIGE i et bilde, er noe annet: det er hva bildet
   * viser. Denne testen gjelder teksten vi selv skriver.
   */
  const tekst = JSON.stringify(jobb.media);
  for (const logo of jobblogoer) {
    assert.ok(
      !tekst.includes(logo.navn),
      `«${logo.navn}» står i media-blokken på /jobb. Kundenavn på denne ` +
        "siden må godkjennes av Pål, ett for ett.",
    );
  }
});

const alleMedier = jobb.media.galleri.luker.flatMap((l) =>
  l.medier.map((m) => ({ ...m, type: l.type })),
);

test("hvert medium i galleriet har alt-tekst som beskriver noe", () => {
  for (const m of alleMedier) {
    assert.ok(
      m.alt.trim().length > 20,
      `«${m.sti}» mangler en alt-tekst som beskriver bildet.`,
    );
    assert.ok(
      !/^bilde|^foto av|^klipp$/i.test(m.alt.trim()),
      `«${m.sti}» har en plassholder, ikke en beskrivelse.`,
    );
  }
  assert.ok(jobb.media.hero.alt.length > 20);
  assert.ok(jobb.media.band.alt.length > 20);
});

test("galleriet viser både film og stillbilder", () => {
  const typer = jobb.media.galleri.luker.map((l) => l.type);
  assert.ok(typer.includes("klipp"), "galleriet har ingen klipp");
  assert.ok(typer.includes("bilde"), "galleriet har ingen stillbilder");
});

test("video veier tyngst, slik bestillingen ba om", () => {
  /*
   * «Vekt video noe mer», 10.12.2026. Før ombyggingen var tre av ti
   * synlige ruter film. Testen vokter at flertallet er film — ikke det
   * nøyaktige tallet, som skal kunne justeres.
   */
  const klipp = jobb.media.galleri.luker.filter((l) => l.type === "klipp");
  assert.ok(
    klipp.length > jobb.media.galleri.luker.length / 2,
    `Bare ${klipp.length} av ${jobb.media.galleri.luker.length} ruter er film.`,
  );
});

test("hver luke har minst to medier å bytte mellom", () => {
  /* En luke med ett medium står stille ved siden av ni som bytter. */
  jobb.media.galleri.luker.forEach((l, k) => {
    assert.ok(l.medier.length >= 2, `Luke ${k} har bare ${l.medier.length}.`);
  });
});

test("galleriet henter fra både nytt og eldre materiale", () => {
  /*
   * Bestillingen var å veksle mellom begge mappene. Det nye ligger i
   * /jobb og /bilder/jobb; det eldre er allerede komprimert og ligger i
   * /reels og /arbeid.
   */
  const stier = alleMedier.map((m) => m.sti);
  assert.ok(stier.some((s) => s.startsWith("/jobb/") || s.startsWith("/bilder/jobb/")));
  assert.ok(stier.some((s) => s.startsWith("/reels/") || s.startsWith("/arbeid/")));
});

test("ingen fil er brukt to steder på siden", () => {
  const alle = [
    `/jobb/${jobb.media.hero.fil}`,
    `/jobb/${jobb.media.band.fil}`,
    ...alleMedier.map((m) => m.sti),
  ];
  assert.equal(
    new Set(alle).size,
    alle.length,
    "Samme klipp to steder leser som at vi ikke har mer å vise.",
  );
});

/**
 * LOGOVEGGEN, lagt til 10.12.2026.
 *
 * Fire luker deler de elleve logoene mellom seg etter indeks % LUKER, og
 * hver luke bytter sin egen logo på sin egen takt. Fordelingen er det
 * eneste i komponenten som kan ryke stille: endrer noen LUKER, eller
 * fjerner nok logoer fra logoer.ts, får en luke null eller én logo — og
 * en luke med null logoer rendrer ingenting, mens en med én står
 * stille ved siden av tre som bytter. Begge deler ser ut som en feil
 * uten å være en feilmelding.
 *
 * TALLET LESES FRA KILDEN så testen ikke kan komme i utakt med den.
 */
const vegg = readFileSync(
  new URL("../src/components/Logovegg.tsx", import.meta.url),
  "utf8",
);

test("hver luke i logoveggen har minst to logoer å bytte mellom", () => {
  const luker = Number(/const LUKER = (\d+)/.exec(vegg)?.[1]);
  assert.ok(Number.isInteger(luker) && luker > 0, "fant ikke LUKER");

  for (let k = 0; k < luker; k++) {
    const mine = jobblogoer.filter((_, i) => i % luker === k);
    assert.ok(
      mine.length >= 2,
      `Luke ${k} har ${mine.length} logo(er). Med færre enn to står den ` +
        "stille ved siden av de andre, eller tom.",
    );
  }
});

test("hver logo havner i nøyaktig én luke", () => {
  /*
   * DET ER DETTE SOM GJØR AT SAMME LOGO ALDRI KAN STÅ TO STEDER
   * SAMTIDIG. Uten det måtte komponenten holde orden på hva de andre
   * lukene viser, og det er en tilstand ingen trenger å ha.
   */
  const luker = Number(/const LUKER = (\d+)/.exec(vegg)?.[1]);
  const fordelt = Array.from({ length: luker }, (_, k) =>
    jobblogoer.filter((_, i) => i % luker === k),
  ).flat();

  assert.equal(fordelt.length, jobblogoer.length);
  assert.equal(new Set(fordelt.map((l) => l.id)).size, jobblogoer.length);
});

test("veggen påstår ingenting om kundeforholdet", () => {
  /*
   * SAMME REGEL SOM FOR LOGORADEN PÅ FORSIDEN. En overskrift over
   * logoene måtte sagt hva forholdet ER, og AGENTS.md er eksplisitt:
   * produksjonskunder navngis aldri som SoMe-abonnenter.
   */
  /* Kommentarene får nevne regelen — det er nettopp der den forklares. */
  const kode = vegg
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/^\s*\/\/.*$/gm, "")
    .toLowerCase();

  for (const ord of ["abonnent", "abonnement", "kundene våre", "våre kunder"]) {
    assert.ok(
      !kode.includes(ord),
      `Logoveggen skriver «${ord}». Den skal vise, ikke påstå.`,
    );
  }
  assert.doesNotMatch(
    kode,
    /<h[1-6]/,
    "Veggen skal ikke ha overskrift. Se Logorad.tsx og logoer.ts.",
  );
});
