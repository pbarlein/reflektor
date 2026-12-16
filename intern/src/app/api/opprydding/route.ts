import { del, list } from "@vercel/blob";
import { NextResponse, type NextRequest } from "next/server";

import { hentBruker } from "@/lib/tilgang";

/**
 * MIDLERTIDIG. Slettes igjen med én gang mappa er tom.
 *
 * Rapportsenteret ble fjernet fra repoet 10.12.2026, men filene det skrev
 * ligger igjen i blob-lageret: ukerapporter med annonseforbruk og kundenavn.
 * De kunne ikke slettes utenfra, fordi `BLOB_READ_WRITE_TOKEN` er av typen
 * `sensitive` og aldri utleveres av Vercels API. Herfra, derimot, er tokenet
 * allerede i kjøretiden.
 *
 * ── TRE PREFIKSER I SAMME LAGER SKAL IKKE RØRES ───────────────────────────
 *
 * `lesing/`, `kunde/` og `laerdom/` er i aktiv bruk — lesestatus,
 * kundeminne og rettelsesminne. De ligger i samme lager som `rapport/`.
 * Derfor er det ikke nok at spørringen er riktig: svaret kontrolleres også.
 * Kommer det én sti utenfor `rapport/`, slettes ingenting.
 *
 * Vaktposten er billig og unødvendig helt til den dagen den ikke er det.
 */
export const runtime = "nodejs";

const PREFIKS = "rapport/";
const FREDET = ["lesing/", "kunde/", "laerdom/"] as const;

/** Alle stier under `rapport/`, gjennom hele pagineringen. */
async function finnStier(): Promise<string[]> {
  const stier: string[] = [];
  let cursor: string | undefined;

  do {
    const side = await list({ prefix: PREFIKS, limit: 1000, cursor });
    for (const blob of side.blobs) stier.push(blob.pathname);
    cursor = side.hasMore ? side.cursor : undefined;
  } while (cursor);

  return stier;
}

export async function POST(foresporsel: NextRequest) {
  const bruker = await hentBruker();
  if (!bruker) {
    return NextResponse.json({ feil: "Ikke innlogget." }, { status: 401 });
  }

  const stier = await finnStier();

  const utenfor = stier.filter(
    (sti) => !sti.startsWith(PREFIKS) || FREDET.some((f) => sti.startsWith(f)),
  );
  if (utenfor.length > 0) {
    return NextResponse.json(
      {
        feil: "Avbrutt. Listen inneholdt stier utenfor rapport/.",
        utenfor: utenfor.slice(0, 20),
      },
      { status: 409 },
    );
  }

  // `del` tar maks 1000 stier per kall.
  for (let i = 0; i < stier.length; i += 1000) {
    await del(stier.slice(i, i + 1000));
  }

  return NextResponse.redirect(
    new URL(`/opprydding?slettet=${stier.length}`, foresporsel.url),
    { status: 303 },
  );
}
