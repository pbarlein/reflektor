import assert from "node:assert/strict";
import test from "node:test";

import { delMedUtheving } from "@/content/sider/_slot.ts";
import { alleSider } from "@/content/sider/index.ts";

/**
 * VERN OM DE PERMANENTE UTHEVINGENE.
 *
 * Frasene i `uthev` er vanlige strenger som skal gjenfinnes i copyen. Skrives
 * copyen om — et komma flyttes, «binding» blir «bindingstid» — slutter frasen
 * å treffe, og uthevingen forsvinner uten at noe sier fra. Siden ville
 * fortsatt bygget og sett riktig ut for den som ikke visste bedre.
 *
 * Derfor kreves NØYAKTIG ett treff: null treff er en utheving som er borte,
 * to treff er en utheving som havner på feil forekomst.
 */
test("hver uthevet frase finnes nøyaktig én gang i copyen", () => {
  let antall = 0;
  for (const side of alleSider) {
    for (const seksjon of side.seksjoner) {
      for (const [id, slot] of Object.entries(seksjon.slots)) {
        if (!slot.uthev) continue;
        assert.ok(slot.verdi, `${id}: uthev uten copy`);
        const verdi: string = slot.verdi;
        for (const frase of slot.uthev) {
          const treff = verdi.split(frase).length - 1;
          assert.equal(
            treff,
            1,
            `${id}: frasen «${frase}» forekommer ${treff} ganger, skal forekomme 1`,
          );
          antall++;
        }
      }
    }
  }
  assert.ok(
    antall > 0,
    "ingen uthevinger funnet — er de fjernet ved et uhell?",
  );
});

test("uthevingene står på de to slottene som er bestilt", () => {
  const med: string[] = [];
  for (const side of alleSider) {
    for (const seksjon of side.seksjoner) {
      for (const [id, slot] of Object.entries(seksjon.slots)) {
        if (slot.uthev) med.push(id);
      }
    }
  }
  assert.deepEqual(med.sort(), ["front.hero.sub", "front.price.note"]);
});

test("et avsnitt uthever høyst tre fraser", () => {
  for (const side of alleSider) {
    for (const seksjon of side.seksjoner) {
      for (const [id, slot] of Object.entries(seksjon.slots)) {
        if (!slot.uthev) continue;
        assert.ok(
          slot.uthev.length <= 3,
          `${id} uthever ${slot.uthev.length} fraser. Over tre stikker ingen av dem seg ut.`,
        );
      }
    }
  }
});

test("delMedUtheving setter teksten sammen igjen uendret", () => {
  const verdi = "Fast pris, ingen binding. Alt er inkludert.";
  const biter = delMedUtheving(verdi, ["ingen binding", "Alt er inkludert"]);
  assert.equal(biter.map((b) => b.tekst).join(""), verdi);
  assert.deepEqual(
    biter.filter((b) => b.uthevet).map((b) => b.tekst),
    ["ingen binding", "Alt er inkludert"],
  );
});

test("delMedUtheving uten fraser gir teksten i én bit", () => {
  const biter = delMedUtheving("Uten noe uthevet.", undefined);
  assert.deepEqual(biter, [{ tekst: "Uten noe uthevet.", uthevet: false }]);
});

test("delMedUtheving hopper over en frase som ikke finnes", () => {
  const verdi = "Fast pris, ingen binding.";
  const biter = delMedUtheving(verdi, ["finnes ikke", "ingen binding"]);
  assert.equal(biter.map((b) => b.tekst).join(""), verdi);
  assert.deepEqual(
    biter.filter((b) => b.uthevet).map((b) => b.tekst),
    ["ingen binding"],
  );
});

test("delMedUtheving lar den første frasen vinne når to overlapper", () => {
  const verdi = "ingen bindingstid her";
  const biter = delMedUtheving(verdi, ["ingen binding", "bindingstid"]);
  assert.equal(biter.map((b) => b.tekst).join(""), verdi);
  assert.deepEqual(
    biter.filter((b) => b.uthevet).map((b) => b.tekst),
    ["ingen binding"],
  );
});
