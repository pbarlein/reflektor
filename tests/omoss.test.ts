import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import { kundecaser } from "@/content/caser.ts";
import { delAvsnitt } from "@/content/faq.ts";
import { omoss } from "@/content/omoss.ts";

/**
 * /om-oss etter 07.12.2026: caser, skjema og bookinglenke.
 *
 * SIDEN ER DEN NEST MEST BESØKTE EGNE SIDEN VI HAR, og den hadde ingen
 * skjema og ingen vei til arbeidet. Nå har den begge, og de tre tingene
 * som kan ryke stille står her.
 *
 * TESTEN LESER KILDEKODEN der verdien bor i JSX. Samme begrunnelse som i
 * skjultefelt.test.ts: `.tsx` kan ikke importeres av Nodes typefjerning.
 */
const side = readFileSync(
  new URL("../src/app/om-oss/page.tsx", import.meta.url),
  "utf8",
);

test("skjemaet melder at henvendelsen kom fra /om-oss", () => {
  /*
   * `side` ER DET ENESTE SOM SKILLER DETTE SKJEMAET FRA /kontaktoss.
   * Verdien står i varselet til Pål og i HubSpot, og den er måten å se
   * hvilken side som faktisk skaffer leads. Står den feil, ser /om-oss ut
   * som /kontaktoss, og da er tallet ikke til å stole på.
   */
  assert.match(
    side,
    /<Kontaktskjema\s+side="\/om-oss"/,
    'Kontaktskjemaet på /om-oss må sendes side="/om-oss".',
  );
});

test("skjemaet får nøkkelen til botporten, som på /kontaktoss", () => {
  assert.match(
    side,
    /turnstileSiteKey=\{turnstileSiteKey\(\)\}/,
    "Uten nøkkelen er porten sovende på nettopp den siden som nå har " +
      "skjema. /kontaktoss sender den, og denne skal gjøre det samme.",
  );
});

test("siden har én H1, og den står øverst", () => {
  assert.equal(
    (side.match(/<h1/g) ?? []).length,
    1,
    "To H1-er på samme side er den feilen som er lett å gjøre når en " +
      "seksjon flyttes inn, og usynlig for alle andre enn søk.",
  );
});

test("caseseksjonen låner ingen overskrift fra kortene", () => {
  /*
   * KORTENE BÆRER H3 — se Casekort.tsx — og de hører under seksjonens
   * egen H2. Ville kortene stått uten en H2 over seg, ville H3-ene hoppet
   * et nivå, og det er nettopp det en skjermleser og en språkmodell leser
   * som struktur.
   */
  const i = side.indexOf('<Merkelapp som="h2">Dokumenterte samarbeid');
  assert.ok(i > 0, "Seksjonen må ha en H2 over kortene.");
  assert.ok(
    i < side.indexOf("<Casekort"),
    "H2-en må stå FØR kortene, ellers hopper H3-ene et nivå.",
  );
});

test("casene hentes fra caser.ts og ikke skrevet av på nytt", () => {
  assert.match(side, /kundecaser\.map/);
  assert.match(side, /<Casekort sak=\{k\} \/>/);
  assert.ok(
    kundecaser.length >= 2,
    "Seksjonen er bygget for de to dokumenterte casene.",
  );
});

test("«Se alt arbeidet» bærer ingen søkeord", () => {
  /*
   * ANKERTEKST ER ET SIGNAL. /vart-arbeid eier ikke et søkeord i kartet i
   * docs/sidearkitektur.md, og en internlenke med en annen sides søkeord i
   * teksten er kannibalisering — samme feil som sokeord.test.ts vokter på
   * overskriftssiden.
   */
  const i = side.indexOf('href="/vart-arbeid"');
  assert.ok(i > 0, "fant ikke lenken til /vart-arbeid");
  const tekst = side.slice(i, i + 400);
  for (const ord of [
    "innholdsproduksjon",
    "reklamefilm",
    "videoproduksjon",
    "employer branding",
    "reels",
    "sosiale medier",
  ]) {
    assert.doesNotMatch(
      tekst,
      new RegExp(ord, "i"),
      `Lenketeksten til /vart-arbeid skal ikke inneholde «${ord}».`,
    );
  }
});

test("«Book en uforpliktende prat» blir faktisk en lenke", () => {
  /*
   * SETNINGEN BER OM EN HANDLING. Sto den som ren tekst, lovet den noe
   * siden ikke holdt — det var den feilen som ble rettet 07.12.2026.
   *
   * `delAvsnitt` deler teksten på frasen. Finnes ikke frasen ordrett,
   * skjer ingenting og avsnittet rendres som vanlig tekst: lenken
   * forsvinner uten en feilmelding. Det er en skrivefeil i innholdet, og
   * det er her den skal fanges.
   */
  const deler = delAvsnitt(omoss.cta.tekst, omoss.cta.lenker);
  const lenker = deler.filter((d) => typeof d !== "string");
  assert.equal(lenker.length, omoss.cta.lenker.length);
  assert.deepEqual(
    lenker.map((l) => (typeof l === "string" ? l : l.sti)),
    ["/book"],
  );
});
