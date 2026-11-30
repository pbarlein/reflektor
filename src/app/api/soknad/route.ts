import { after, NextResponse, type NextRequest } from "next/server";

import { sendSoknadVarsel } from "@/lib/lead";
import { foroftig, klientnokkel } from "@/lib/skjemavern";
import { lesSoknad, moterKravene } from "@/lib/soknad";

/**
 * Søknader på stilling.
 *
 * ───────────────────────── DEN KRITISKE FORSKJELLEN ──────────────────────
 *
 * DENNE RUTA RØRER IKKE HUBSPOT, OG DET ER IKKE EN FORGLEMMELSE. En søker
 * som ble opprettet som kontakt der ville blitt plukket opp av
 * lead-e-postjobben, som går hvert femte minutt og sender presentasjon,
 * bookinglenke og en påminnelse dagen etter til alle nye kontakter uten
 * `lead_epost1_sendt`. Den som søkte på jobb ville fått et salgsløp.
 *
 * DEN RØRER HELLER IKKE `/takk`. Den siden bærer GA4-hendelsen og
 * Ads-konverteringen som måler Reflektors eneste KPI, og 107+ historiske
 * konverteringer henger på den. En søknad er ikke et lead, og en søknad som
 * telles som et lead ødelegger tallet. Kvitteringen er `/jobb/sendt`, som
 * ikke har noen hendelse i det hele tatt.
 *
 * SØKNADEN LAGRES INGEN STEDER. Den blir én e-post. Det er samtidig det
 * enkleste personvernsvaret som finnes: det er ingenting å slette andre
 * steder enn i innboksen, og det er det siden lover.
 *
 * ──────────────────────────── TO SLAGS AVSLAG ────────────────────────────
 *
 * BOT-SIGNALER GIR FALSK SUKSESS. Honningkrukke, for rask innsending og
 * mengdegrense svarer som om alt gikk bra, men sender ingen e-post. Et
 * annet svar ville fortalt boten nøyaktig hva som avslørte den.
 *
 * VALIDERINGSFEIL GIR EKTE FEIL. En søker som glemte et felt skal få vite
 * hvilket. Her er det motsatt av bot-regelen: mennesket trenger svaret, og
 * en bot lærer ingenting av at et påkrevd felt er påkrevd.
 */

export const dynamic = "force-dynamic";

/**
 * Honningkrukka.
 *
 * ANNET FELTNAVN ENN KONTAKTSKJEMAET, som bruker «firmanavn». To skjemaer
 * med samme skjulte felt er ett felt å lære seg for den som skriver en bot
 * mot nettstedet.
 */
const HONNINGKRUKKE = "postadresse";

/** Under dette er innsendingen maskinell. Samme grense som kontaktskjemaet. */
const MINSTE_TID_MS = 3000;

export async function POST(req: NextRequest) {
  const json = req.headers.get("x-soknad") === "json";

  let data: FormData;
  try {
    data = await req.formData();
  } catch {
    return ok(req, json);
  }

  /*
    EGEN TELLER FOR SØKNADER. `foroftig` deler ett kart på tvers av ruter, og
    uten prefikset ville en som spammer søknadsskjemaet brukt opp kvoten til
    kontaktskjemaet fra samme IP — altså stengt inngangen for leads, som er
    det eneste nettstedet måles på.
  */
  const nokkel = `soknad:${klientnokkel(req.headers)}`;
  if (foroftig(nokkel)) {
    console.warn(`[soknad] Over mengdegrensen for ${nokkel}. IKKE sendt.`);
    return ok(req, json);
  }

  if (data.get(HONNINGKRUKKE)) {
    console.warn("[soknad] Honningkrukka var fylt ut. IKKE sendt.");
    return ok(req, json);
  }

  const lastet = Number(data.get("lastet") ?? 0);
  if (lastet && Date.now() - lastet < MINSTE_TID_MS) {
    console.warn("[soknad] Innsendt på under tre sekunder. IKKE sendt.");
    return ok(req, json);
  }

  const svar = lesSoknad({
    tekst: (navn) => data.get(navn),
    flere: (navn) => data.getAll(navn),
  });

  if (!svar.ok) {
    /*
      INGEN PERSONOPPLYSNINGER I LOGGEN. Bare hvilke felter som manglet —
      det er det som trengs for å se om skjemaet har et problem, og
      ingenting av det peker på en person.
    */
    console.info(
      `[soknad] Avvist av validering: ${svar.mangler.map((m) => m.felt).join(", ")}`,
    );
    if (json) {
      return NextResponse.json(
        { ok: false, mangler: svar.mangler },
        { status: 422 },
      );
    }
    /*
      UTEN JAVASCRIPT FINNES DET INGEN STED Å VISE FEILEN. Da sendes
      søkeren tilbake til skjemaet med en melding i adressen. Verdiene går
      tapt, og det er prisen for at skjemaet også virker uten skript —
      nettleserens egne `required` fanger det aller meste før det kommer
      hit.
    */
    const url = new URL("/jobb", req.url);
    url.searchParams.set("feil", svar.mangler[0]!.felt);
    url.hash = "soknad";
    return NextResponse.redirect(url, 303);
  }

  const soknad = svar.soknad;

  /*
    E-POSTEN SENDES ETTER AT SVARET ER GITT. Søkeren skal ikke vente på
    Resend, og utfallet hennes er det samme uansett hva Resend svarer.
  */
  const etterpa = async () => {
    try {
      await sendSoknadVarsel({ soknad, moterKravene: moterKravene(soknad) });
      console.info(
        `[soknad] Søknad videresendt. Krav møtt: ${moterKravene(soknad)}. Lenker: ${soknad.lenker.length}.`,
      );
    } catch {
      /* Logget i lead.ts. */
    }
  };

  try {
    after(etterpa);
  } catch (feil) {
    console.error("[soknad] after() var ikke tilgjengelig:", feil);
    void etterpa();
  }

  return ok(req, json);
}

/** 303 gjør POST om til GET, så kvitteringen ikke kan sendes inn på nytt. */
function ok(req: NextRequest, json: boolean) {
  if (json) return NextResponse.json({ ok: true });
  return NextResponse.redirect(new URL("/jobb/sendt", req.url), 303);
}
