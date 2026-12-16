import assert from "node:assert/strict";
import test from "node:test";

import { ALLE_SPOR } from "../src/content/faser.ts";
import { STANDARDER, standarden } from "../src/content/standarder.ts";

/**
 * Standarden er den ene seksjonen siden egentlig finnes for, og den har to
 * feilmodi som begge er stille.
 *
 * DEN FØRSTE: et spor uten innhold OG uten utkast. Da står seksjonen tom,
 * og en tom seksjon leses som «her er det ingenting å si» i stedet for
 * «dette har ingen skrevet ennå». Testen krever at det alltid er minst ett
 * av de to.
 *
 * DEN ANDRE: en vedtatt standard uten dato og eier. Da kan ingen vite om
 * regelen er fra i fjor, og ingen vet hvem man skal spørre. En regel man
 * ikke kan utfordre, blir fulgt til den er feil — og så blir den fulgt
 * litt til.
 */

const ISO = /^\d{4}-\d{2}-\d{2}$/;

test("hvert spor har nøyaktig én standard, og den peker på seg selv", () => {
  const nokler = Object.keys(STANDARDER).sort();
  assert.deepEqual(
    nokler,
    ALLE_SPOR.map((f) => f.id).sort(),
    "STANDARDER må ha ett oppslag per spor i faser.ts — verken flere eller færre",
  );

  for (const f of ALLE_SPOR) {
    assert.equal(
      standarden(f.id).spor,
      f.id,
      `standarden for «${f.navn}» har feil spor i seg`,
    );
  }
});

test("ingen fase står igjen med en tom seksjon", () => {
  for (const f of ALLE_SPOR) {
    const s = standarden(f.id);
    assert.ok(
      s.avsnitt.length > 0 || s.utkast.length >= 3,
      `«${f.navn}» har hverken skrevet standard eller nok utkastpunkter. ` +
        `Skriv standarden, eller la minst tre utkastpunkter stå.`,
    );
  }
});

test("utkastpunktene er utfylt, og overskriftene er unike i sitt spor", () => {
  for (const f of ALLE_SPOR) {
    const s = standarden(f.id);
    const sett = new Set<string>();

    for (const u of s.utkast) {
      assert.ok(
        u.overskrift.trim().length > 0,
        `tom overskrift i utkastet til «${f.navn}»`,
      );
      assert.ok(
        u.hjelp.trim().length > 0,
        `«${u.overskrift}» i «${f.navn}» mangler hjelpeteksten — ` +
          `det er den som gjør forslaget brukbart`,
      );
      assert.ok(
        !sett.has(u.overskrift),
        `«${u.overskrift}» står to ganger i utkastet til «${f.navn}»`,
      );
      sett.add(u.overskrift);
    }
  }
});

test("en vedtatt standard har dato og eier", () => {
  for (const f of ALLE_SPOR) {
    const s = standarden(f.id);
    if (s.avsnitt.length === 0) continue;

    assert.ok(
      s.vedtatt && ISO.test(s.vedtatt),
      `«${f.navn}» har skrevet standard, men mangler gyldig «vedtatt»-dato`,
    );
    assert.ok(
      s.eier && s.eier.trim().length > 0,
      `«${f.navn}» har skrevet standard, men ingen eier`,
    );

    for (const a of s.avsnitt) {
      assert.ok(
        a.overskrift.trim().length > 0 && a.tekst.trim().length > 0,
        `tomt avsnitt i standarden for «${f.navn}»`,
      );
    }
  }
});
