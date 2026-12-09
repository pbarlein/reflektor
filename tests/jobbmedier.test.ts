import assert from "node:assert/strict";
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
