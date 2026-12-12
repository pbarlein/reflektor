import { NextResponse, type NextRequest } from "next/server";

import {
  COOKIE_NAVN,
  FORNY_ETTER,
  cookieValg,
  lesSesjonMedUtlop,
  signerSesjon,
} from "@/lib/sesjon";

/**
 * `proxy.ts`, IKKE `middleware.ts`.
 *
 * Next 16 har døpt om middleware til proxy. `middleware.ts` virker fortsatt,
 * men er merket deprecated, og filen ville vært en tidsinnstilt
 * oppgraderingsjobb. Funksjonen er den samme.
 *
 * ROLLEN ER SMAL MED VILJE. Dette laget gjør ÉN ting: sender en forespørsel
 * uten gyldig sesjonscookie til innloggingen. Selve autorisasjonen skjer i
 * `krevBruker()` på hver side — se src/lib/tilgang.ts for hvorfor begge
 * deler finnes.
 */
export async function proxy(foresporsel: NextRequest) {
  const { pathname, search } = foresporsel.nextUrl;

  const sesjon = await lesSesjonMedUtlop(
    foresporsel.cookies.get(COOKIE_NAVN)?.value,
  );
  if (sesjon) {
    // Allerede innlogget? Da er innloggingssiden feil sted å være.
    const svar =
      pathname === "/logg-inn"
        ? NextResponse.redirect(new URL("/", foresporsel.url))
        : NextResponse.next();

    /*
     * ── SESJONEN FORNYES VED BRUK ──────────────────────────────────────
     *
     * Til 12.12.2026 utløp den sju dager etter INNLOGGINGEN, uansett hvor
     * ofte den ble brukt. Den som åpnet intranettet hver morgen, logget
     * likevel inn på nytt hver uke — friksjonen rammet de flittigste
     * hardest.
     *
     * Nå skrives cookien på nytt når det er mindre enn halve levetiden
     * igjen. En sesjon i daglig bruk utløper aldri; en som har ligget
     * ubrukt en måned, gjør det.
     *
     * Bare cookien fornyes, ikke tilgangen: stenges Google-kontoen, er
     * neste innlogging stengt uansett hva denne sier. Og `krevBruker()`
     * sjekker fortsatt selv på hver side — se src/lib/tilgang.ts.
     */
    const igjen = sesjon.utloper - Math.floor(Date.now() / 1000);
    if (igjen < FORNY_ETTER) {
      svar.cookies.set(
        COOKIE_NAVN,
        await signerSesjon(sesjon.bruker),
        cookieValg(foresporsel.nextUrl.protocol === "https:"),
      );
    }

    return svar;
  }

  if (pathname === "/logg-inn" || pathname.startsWith("/api/auth/")) {
    return NextResponse.next();
  }

  /*
   * API-RUTER FÅR 401, IKKE EN VIDERESENDING.
   *
   * En `fetch()` følger 307-en videre til /logg-inn og får en HTML-side
   * tilbake. Klienten prøver da å lese den som JSON, feiler, og viser
   * «noe gikk galt» — i stedet for «du er logget ut», som er det som
   * faktisk skjedde. En API-klient skal få en statuskode den kan handle på.
   *
   * Dette er fortsatt bare det optimistiske laget: hver rute sjekker
   * sesjonen selv. Se src/lib/tilgang.ts.
   */
  if (pathname.startsWith("/api/")) {
    return NextResponse.json({ feil: "ikke-innlogget" }, { status: 401 });
  }

  /*
   * `neste` tar brukeren dit hen faktisk skulle, etter innlogging. Uten den
   * lander enhver delt lenke til en rubrikk på forsiden, og mottakeren må
   * lete seg fram igjen.
   *
   * KUN STIEN, aldri en absolutt URL: `neste=https://angriper.no` ville gjort
   * innloggingen til en åpen videresending. Verdien valideres én gang til
   * der den brukes — se /api/auth/retur.
   */
  const mal = new URL("/logg-inn", foresporsel.url);
  if (pathname !== "/") mal.searchParams.set("neste", pathname + search);
  return NextResponse.redirect(mal);
}

export const config = {
  /*
   * Alt unntatt Next sine egne filer, ikoner og media i /medier.
   *
   * MEDIA ER BEVISST UTENFOR. Klippene og bildene er de samme filene som
   * ligger åpent på reflektor.no; å kjøre hver enkelt av dem gjennom en
   * HMAC-verifisering er ren kostnad. Er det innhold som IKKE skal være
   * åpent, hører det ikke hjemme i /public i det hele tatt — da skal det
   * ligge bak et eget endepunkt. Se LES-MEG.md.
   *
   * ROBOTS.TXT MÅ OGSÅ UTENFOR, og det er en RETTELSE. Den lå innenfor, og
   * da svarte den 307 mot /logg-inn — altså fikk ingen crawler noen gang
   * se `Disallow: /`. En robots.txt bak innlogging er en robots.txt som
   * ikke finnes, og en crawler uten regler antar at alt er lov.
   *
   * Sidene er riktignok `noindex` uansett, så dette var aldri eneste
   * sperre. Men å ha to sperrer der den ene er slått av uten at noen vet
   * det, er verre enn å ha én.
   */
  matcher: [
    "/((?!_next/static|_next/image|medier/|robots.txt|favicon.ico|.*\\.svg$).*)",
  ],
};
