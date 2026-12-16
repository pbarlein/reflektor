import assert from "node:assert/strict";
import test from "node:test";

import { VERDIORDENE, VERDISETNINGEN } from "../src/content/verdier.ts";

/**
 * Verdiene står som én setning, og `Verdiene.tsx` løfter tre ord inne i den
 * ved å SØKE dem opp i setningen. Det er den konstruksjonen disse testene
 * beskytter.
 *
 * Feilmodusen er stille: skriver noen om setningen uten å oppdatere ordene,
 * finner komponenten ingen treff, hopper pent over uthevingen og rendrer en
 * helt flat linje. Ingenting krasjer, ingenting ser ødelagt ut i koden, og
 * forsiden mister det eneste som gjorde setningen lesbar i et øyekast.
 */

test("hvert verdiord finnes i verdisetningen", () => {
  for (const ord of VERDIORDENE) {
    assert.ok(
      VERDISETNINGEN.includes(ord),
      `«${ord}» står i VERDIORDENE, men ikke i VERDISETNINGEN — ` +
        `uthevingen på forsiden blir da stille borte`,
    );
  }
});

test("verdiordene står i samme rekkefølge som i setningen", () => {
  const posisjoner = VERDIORDENE.map((o) => VERDISETNINGEN.indexOf(o));
  const sortert = [...posisjoner].sort((a, b) => a - b);

  assert.deepEqual(
    posisjoner,
    sortert,
    "VERDIORDENE skal stå i den rekkefølgen de opptrer i setningen, " +
      "slik at listen kan leses som en oppsummering av den",
  );
});

test("verdiordene overlapper ikke hverandre", () => {
  // «forberedte» inni «godt forberedte» ville gitt dobbel utheving av samme
  // tekst, og komponenten måtte kaste bort det ene treffet i stillhet.
  for (const a of VERDIORDENE) {
    for (const b of VERDIORDENE) {
      if (a === b) continue;
      assert.ok(
        !a.includes(b),
        `«${b}» er en del av «${a}» — velg ett av dem`,
      );
    }
  }
});

test("setningen er én setning, ikke en punktliste", () => {
  assert.ok(
    !VERDISETNINGEN.includes("\n"),
    "verdisetningen skal stå på én linje",
  );
  assert.ok(
    VERDISETNINGEN.startsWith("Vi er"),
    "setningen skal være noe huset sier om seg selv, ikke tre løse ord",
  );
});
