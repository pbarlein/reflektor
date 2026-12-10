import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import { jobb } from "@/content/jobb.ts";
import { kundelogoer } from "@/content/logoer.ts";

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
  for (const logo of kundelogoer) {
    assert.ok(
      !tekst.includes(logo.navn),
      `«${logo.navn}» står i media-blokken på /jobb. Kundenavn på denne ` +
        "siden må godkjennes av Pål, ett for ett.",
    );
  }
});

test("hvert element i galleriet har alt-tekst som beskriver noe", () => {
  for (const e of jobb.media.galleri.elementer) {
    assert.ok(
      e.alt.trim().length > 20,
      `«${e.fil}» mangler en alt-tekst som beskriver bildet.`,
    );
    assert.ok(
      !/^bilde|^foto av|^klipp$/i.test(e.alt.trim()),
      `«${e.fil}» har en plassholder, ikke en beskrivelse.`,
    );
  }
  assert.ok(jobb.media.hero.alt.length > 20);
  assert.ok(jobb.media.band.alt.length > 20);
});

test("galleriet viser både film og stillbilder", () => {
  /*
   * DET ER HELE ARGUMENTET. Ingressen sier at samme oppdrag gir både
   * foto og film — står det bare film igjen, er setningen ikke lenger
   * sann, og det er den typen avvik ingen ser.
   */
  const typer = jobb.media.galleri.elementer.map((e) => e.type);
  assert.ok(typer.includes("klipp"), "galleriet har ingen klipp");
  assert.ok(typer.includes("bilde"), "galleriet har ingen stillbilder");
});

test("galleriet viser mer enn ett format", () => {
  // Stående og kvadratisk side om side er det som sier hva jobben er.
  const formater = new Set(jobb.media.galleri.elementer.map((e) => e.format));
  assert.ok(
    formater.size > 1,
    "Alle elementene har samme format. Da er mosaikken bare et rutenett.",
  );
});

test("ingen fil er brukt to steder på siden", () => {
  const alle = [
    jobb.media.hero.fil,
    jobb.media.band.fil,
    ...jobb.media.galleri.elementer.map((e) => e.fil),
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
    const mine = kundelogoer.filter((_, i) => i % luker === k);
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
    kundelogoer.filter((_, i) => i % luker === k),
  ).flat();

  assert.equal(fordelt.length, kundelogoer.length);
  assert.equal(new Set(fordelt.map((l) => l.id)).size, kundelogoer.length);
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
