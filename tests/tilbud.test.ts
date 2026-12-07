import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import { tilbud } from "../src/content/site.ts";

/**
 * `inngar` og `inngarKort` er to utgaver av den samme leveransen: den lange
 * ligger i JSON-LD-en på forsiden, den korte står på siden. Går de fra
 * hverandre, lover markeringen noe annet enn teksten — og det er nøyaktig
 * den feilen ingen oppdager, fordi den bare er synlig for maskiner.
 *
 * Testen er derfor ikke pedanteri. Den er det eneste som binder de to
 * listene sammen.
 */

test("inngarKort har like mange punkter som inngar", () => {
  assert.equal(tilbud.inngarKort.length, tilbud.inngar.length);
});

test("ingen av de korte punktene er tomme eller lengre enn de lange", () => {
  tilbud.inngarKort.forEach((kort, i) => {
    assert.ok(kort.trim().length > 0, `punkt ${i} er tomt`);
    assert.ok(
      kort.length <= tilbud.inngar[i].length,
      `punkt ${i} er ikke kortere enn originalen`,
    );
  });
});

/**
 * «Produksjonsmål» er Påls eget forbehold på videotallet, og AGENTS.md sier
 * at det ikke skal mykes opp eller fjernes. Den korte utgaven er stedet det
 * er lettest å miste det, siden hele poenget der er å stryke ord.
 */
test("forbeholdet om produksjonsmål står i begge utgavene", () => {
  assert.ok(tilbud.inngar.some((p) => p.includes("Produksjonsmål")));
  assert.ok(tilbud.inngarKort.some((p) => p.includes("Produksjonsmål")));
  assert.ok(tilbud.stillbilder.includes("produksjonsmål og ikke en garanti"));
});

/**
 * PRISUTVIDEREN, lagt til 07.12.2026.
 *
 * «Se hva som er inkludert» står under prislinja på forsiden og åpner de
 * seks punktene der leseren er, i stedet for 6,5 skjermer lenger ned.
 *
 * TRE TING KAN RYKE STILLE, og det er dem testene under vokter:
 * at lista begynner å leve sitt eget liv i komponenten, at utvideren
 * slutter å virke uten JavaScript, og at markeringen blir ugyldig.
 */
const pris = readFileSync(
  new URL("../src/components/forside/Pris.tsx", import.meta.url),
  "utf8",
);

test("utvideren leser lista, og skriver ikke av punktene", () => {
  assert.match(
    pris,
    /tilbud\.inngarKort\.map/,
    "Punktene må komme fra samme kilde som seksjonen «Dette inngår». " +
      "Skrevet av, kan de to stedene love forskjellige ting.",
  );
  for (const punkt of tilbud.inngarKort) {
    assert.ok(
      !pris.includes(punkt),
      `«${punkt.slice(0, 32)}…» står ordrett i komponenten.`,
    );
  }
});

test("utvideren virker uten JavaScript", () => {
  /*
   * <details>/<summary> OG INGEN TILSTAND. Svarene står i DOM-en også
   * lukket, så de leses av språkmodeller — og utvideren virker på den
   * første rendringen, før hydrering, og for den som blokkerer skript.
   */
  assert.match(pris, /<details className="group mt-8/);
  assert.match(pris, /<summary\n\s+data-cta="pris-inkludert"/);
});

test("hele prislinja er del av klikkflaten", () => {
  const i = pris.indexOf('data-cta="pris-inkludert"');
  const j = pris.indexOf("</summary>", i);
  assert.ok(i > 0 && j > i, "fant ikke summary-en");
  assert.match(
    pris.slice(i, j),
    /tilbud\.prisPerManed\.toLocaleString/,
    "Prisen må stå INNE i <summary>. Blikket står på prisen, og en liten " +
      "lenke under den er et mindre treffpunkt enn flaten som allerede " +
      "har oppmerksomheten.",
  );
});

test("ingenting inne i summary er et avsnitt", () => {
  /*
   * <summary> tar FRASEINNHOLD. En <p> der er ugyldig markering, og
   * markering:check er ikke stedet å oppdage det.
   */
  const i = pris.indexOf('data-cta="pris-inkludert"');
  const j = pris.indexOf("</summary>", i);
  assert.doesNotMatch(pris.slice(i, j), /<p[\s>]/);
});

test("knappen under prisen er urørt", () => {
  // `cta-pris` er et målepunkt i Clarity. Utvideren skal ikke erstatte den.
  assert.match(pris, /id="cta-pris"/);
  assert.match(pris, /data-cta="pris"/);
});
