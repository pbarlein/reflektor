import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync, readdirSync } from "node:fs";

import { SEKSJONSLUFT } from "@/components/forside/rytme.ts";

/**
 * Forsidens vertikale rytme.
 *
 * REGELEN ER GAMMEL, VERDIENE VAR DET IKKE. «Hver seksjon betaler for
 * luften under seg, ingen har luft over» har stått i Arbeidet.tsx hele
 * tiden, og den ble fulgt. Men hver seksjon hadde sin egen verdi: pb-14,
 * pb-16, pb-20, pb-24 og pb-28, med fem sm-varianter oppå. Luften over
 * priskortet ble 144 px og luften under 80.
 *
 * Målt i nettleseren 04.10.2026, 1440 px bred: 144 over, 80 under. Etter:
 * 96 og 96.
 *
 * Testen fanger den eneste måten dette kan gli fra hverandre igjen på: at
 * noen skriver en pb-verdi rett på en seksjon i stedet for å bruke
 * konstanten.
 */

const KATALOG = "src/components/forside";

/** Seksjoner som med vilje ikke er en seksjon på forsiden. */
const UNNTAK = new Set(["rytme.ts"]);

function filer(): string[] {
  return readdirSync(KATALOG).filter(
    (n) => n.endsWith(".tsx") && !UNNTAK.has(n),
  );
}

test("ingen forsideseksjon skriver sin egen bunnluft", () => {
  const syndere: string[] = [];
  for (const navn of filer()) {
    const kilde = readFileSync(`${KATALOG}/${navn}`, "utf8");
    for (const m of kilde.matchAll(/<section[^>]*className="([^"]*)"/g)) {
      if (/\bs?m?:?pb-\d+/.test(m[1]!)) syndere.push(`${navn}: ${m[1]}`);
    }
  }
  assert.deepEqual(syndere, [], "disse setter pb rett på <section>");
});

test("hver forsideseksjon bruker den felles verdien", () => {
  for (const navn of filer()) {
    const kilde = readFileSync(`${KATALOG}/${navn}`, "utf8");
    const seksjoner = [...kilde.matchAll(/<section[^>]/g)];
    if (!seksjoner.length) continue;
    assert.ok(
      kilde.includes("SEKSJONSLUFT"),
      `${navn} har en <section> uten å bruke SEKSJONSLUFT`,
    );
  }
});

/**
 * VERDIEN SKAL VÆRE DEN SAMME PÅ BEGGE SIDER AV ENHVER SEKSJON. Det følger
 * av at det bare finnes én verdi — men bare hvis den verdien faktisk er én
 * bunnluft og ikke en blanding.
 */
test("den felles verdien er én bunnluft, mobil og skjerm", () => {
  assert.match(SEKSJONSLUFT, /^pb-\d+ sm:pb-\d+$/);
  assert.equal(SEKSJONSLUFT, "pb-16 sm:pb-24");
});

/**
 * HEROEN PÅ LAVE SKJERMER, lagt til 07.12.2026.
 *
 * Samtykkebanneret er festet til bunnen av vinduet. Målt: uten reglene
 * under lå «Få et strategiforslag» inne i banneret på de laveste
 * vinduene — forsidens første oppfordring, dekket av et banner.
 *
 * KLARINGEN ER MÅLT I NETTLESER på ni vindusstørrelser, fra 375×667 til
 * 1440×900, og alle klarerer. Testen her kan ikke måle piksler; den
 * vokter koblingen mellom klassenavnene og reglene, som er den ene måten
 * dette kan ryke stille på: en klasse som fjernes under opprydding, og en
 * CSS-regel som blir stående uten noe å treffe.
 */
const hero = readFileSync(
  new URL("../src/components/forside/Hero.tsx", import.meta.url),
  "utf8",
);
const css = readFileSync(
  new URL("../src/app/globals.css", import.meta.url),
  "utf8",
);

test("heroens lavskjermklasser finnes både i koden og i CSS-en", () => {
  for (const klasse of [
    "hero-rytme",
    "hero-ingress",
    "hero-handling",
    "hero-bevis",
  ]) {
    assert.ok(hero.includes(klasse), `Hero.tsx mangler klassen «${klasse}».`);
    assert.ok(
      css.includes(`.${klasse}`),
      `globals.css har ingen regel for «${klasse}».`,
    );
  }
});

test("reglene ligger bak høyde, ikke bredde", () => {
  /*
   * DET ER HØYDEN SOM AVGJØR. iOS Safari gir et synlig vindu som er
   * 100–180 px lavere enn skjermen, og det er vinduet banneret festes
   * til. Et breddebrekkpunkt ville truffet feil telefoner.
   */
  assert.match(css, /@media \(max-height: 800px\)/);
  assert.match(css, /@media \(max-height: 700px\)/);
});

test("den vanlige rytmen står urørt på høye skjermer", () => {
  // Reglene er overstyringer i et høydespørsmål, ikke en ny grunnverdi.
  assert.match(hero, /hero-rytme pt-16 sm:pt-24/);
  assert.match(hero, /hero-ingress mt-7/);
  assert.match(hero, /hero-handling mt-9/);
  assert.match(hero, /hero-bevis mt-10/);
});
