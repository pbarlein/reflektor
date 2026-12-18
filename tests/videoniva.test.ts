import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";

/**
 * H.264-NIVÅ PÅ ALLE KLIPP.
 *
 * Skrevet 18.12.2026 etter en ekte feil på produksjon: heroklippet ble
 * kodet i 1440x2560 med `-preset veryslow`, og x264 valgte da nivå 6.0
 * for å få plass til 16 referansebilder i dekoderbufferet. Nivå 6.0 er
 * laget for 8K og støttes ikke av maskinvaredekoderne i Safari, iOS eller
 * de fleste nettlesere. Resultatet var at filmen viste noen bilder og
 * frøs. Den så riktig ut i hver eneste måling jeg gjorde — SSIM,
 * lastetid, skjermbilde i Chromium — fordi Chromium falt tilbake til
 * programvaredekoding uten å klage.
 *
 * Nivået leses rett ut av `avcC`-boksen i fila, ikke via ffprobe, slik at
 * testen kjører uten eksterne verktøy i CI.
 *
 * 5.1 er taket her fordi det er det høyeste nivået som dekodes i
 * maskinvare på alt som er i bruk. Resten av klippene på siden ligger på
 * 3.0-5.0 fra før.
 */

const TAK = 51;

function klipp(katalog: string): string[] {
  const ut: string[] = [];
  for (const navn of readdirSync(katalog)) {
    const sti = join(katalog, navn);
    if (statSync(sti).isDirectory()) ut.push(...klipp(sti));
    else if (navn.endsWith(".mp4")) ut.push(sti);
  }
  return ut;
}

/** Leser AVCProfileIndication og AVCLevelIndication fra `avcC`-boksen. */
function avcNiva(sti: string): { profil: number; niva: number } {
  const b = readFileSync(sti);
  const i = b.indexOf("avcC");
  assert.ok(i > 0, `${sti}: fant ingen avcC-boks`);
  // avcC: configurationVersion(1) AVCProfileIndication(1)
  //       profile_compatibility(1) AVCLevelIndication(1)
  return { profil: b[i + 5], niva: b[i + 7] };
}

test("ingen klipp ligger over H.264-nivå 5.1", () => {
  const filer = klipp("public");
  assert.ok(filer.length > 20, "fant uventet få klipp");
  const forHoye = filer
    .map((sti) => ({ sti, ...avcNiva(sti) }))
    .filter((k) => k.niva > TAK);
  assert.deepEqual(
    forHoye.map((k) => `${k.sti} (nivå ${k.niva / 10})`),
    [],
    "disse klippene dekodes ikke i maskinvare og kan fryse",
  );
});

test("heroklippet ligger på et nivå som dekodes overalt", () => {
  const { profil, niva } = avcNiva("public/reels/antonburst.mp4");
  assert.equal(profil, 100, "heroklippet skal være High profile");
  assert.ok(
    niva <= 42,
    `heroklippet ligger på nivå ${niva / 10}; det lastes av hver besøkende og skal ligge på 4.2 eller lavere`,
  );
});
