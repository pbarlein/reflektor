import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

/**
 * TESTVERNET, bestilt av Pål 07.12.2026.
 *
 * To brytere med samme formål: egne tester skal ikke bli tall. Den ene
 * stopper skrivingen til HubSpot utenom produksjon — den måles i
 * miljo.test.ts. Den andre stopper GTM-containeren når adressen bærer
 * `utm_source=test`, og den er det denne fila vokter.
 *
 * TESTENE LESER KILDEKODEN og ikke en kjørende nettleser. Både
 * `Sporing.tsx` og rutehåndtereren er filer Nodes typefjerning ikke kan
 * importere som moduler med JSX og Next-avhengigheter, og vernet er
 * dessuten en STRENG som sendes til nettleseren. Mønsteret er det som kan
 * forsvinne stille; det er mønsteret som sjekkes. Virkningen er kontrollert
 * i en ekte nettleser mot den levende siden.
 */
const sporing = readFileSync(
  new URL("../src/components/Sporing.tsx", import.meta.url),
  "utf8",
);
const rute = readFileSync(
  new URL("../src/app/api/skjema/route.ts", import.meta.url),
  "utf8",
);

test("containeren lastes bare når testmarkøren ikke er satt", () => {
  assert.match(
    sporing,
    /if\(!window\.__reflektorTest\)\{\(function\(w,d,s,l,i\)/,
    "GTM-snutten må stå bak testmarkøren. Uten vakten telles Påls egne " +
      "testinnsendinger som konverteringer på /takk.",
  );
});

test("markøren settes av utm_source=test og bare av den", () => {
  const vern = sporing.slice(sporing.indexOf("const TESTVERN"));

  assert.match(
    vern,
    /utm_source=test\(\?:&\|\$\)/,
    "Verdien må stå alene. «testdrive» og «latest» er ikke testbesøk.",
  );
  assert.match(
    vern,
    /sessionStorage\.setItem\('reflektor_test'/,
    "/takk er en egen sidelasting uten parameteren i adressen. Uten " +
      "markøren i sessionStorage måles nettopp konverteringen likevel.",
  );
});

test("et sperret sessionStorage slår av vernet, ikke sporingen", () => {
  /*
   * `sessionStorage` kaster i privat modus og med blokkerte
   * nettstedsdata. Standarden må være å måle: et vern som lukker
   * sporingen ved tvil, er en stille måte å miste KPI-en på.
   */
  assert.match(
    sporing,
    /catch\(e\)\{window\.__reflektorTest=false;\}/,
    "Feiler lagringen, skal containeren lastes som normalt.",
  );
});

test("leadet sendes til HubSpot bare fra produksjon", () => {
  assert.match(
    rute,
    /if \(erProduksjon\(\)\) \{\s*iHubspot = await sendLeadTilHubspot\(/,
    "Kallet til HubSpot må stå bak erProduksjon(). En testkontakt havner " +
      "i samme liste som leadene Pål ringer samme dag.",
  );
});

test("svaret til besøkende er uendret utenom produksjon", () => {
  /*
   * HELE POENGET MED BRYTEREN er at flyten kan testes helt fram. Stopper
   * den 303-en, er det ikke lenger skjemaet som testes.
   *
   * `/takk` ER HELLIG: URL-en og GA4-hendelsen bærer 107+ historiske
   * konverteringer. Redirecten er den samme for alle, i alle miljøer.
   */
  assert.equal(
    (rute.match(/303/g) ?? []).length > 0,
    true,
    "Ruten må fortsatt svare med 303 til /takk.",
  );
  assert.doesNotMatch(
    rute,
    /erProduksjon\(\)[\s\S]{0,400}?NextResponse\.redirect/,
    "Redirecten skal ikke stå bak miljøbryteren.",
  );
});
