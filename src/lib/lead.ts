/**
 * Levering av skjemaleads på e-post.
 *
 * Leads er den eneste KPI-en (brief 0.3). Derfor to prinsipper her:
 *
 * 1. Redirect til /takk skal ALLTID skje, også når e-posten feiler. Mister vi
 *    den sidevisningen, mister vi GA4-hendelsen og Google Ads-konverteringen –
 *    altså selve målingen. En lead som kommer fram men ikke telles er ille;
 *    en som verken kommer fram eller telles er verre.
 * 2. Feil logges tydelig. De er kun synlige i Vercel-loggen, så en testinnsending
 *    etter hver endring er ikke valgfritt.
 *
 * VARSELET ER NÅ DET ENESTE PÅL FÅR. Endret av Cowork 03.10.2026: HubSpots
 * egne skjemavarsler er slått av, og arbeidsflyten «Nytt lead – inbound»
 * varsler bare for Meta-leads. Det som før var ett av tre varsler, er nå det
 * eneste — og da er formatet ikke en smaksak lenger.
 *
 * Nøkkelen ligger i Vercel-miljøvariabler, aldri i repoet (brief 8.1.2).
 */

import { randomUUID } from "node:crypto";

import { avbrytLenke } from "./avbrytsignatur";
import { faarPaaminnelse, osloTekst, paaminnelseTekst } from "./paaminnelse";
import { planlagtSending, venterPaaVinduet } from "./sendevindu";
import { rensEnLinje, serUtSomEpost } from "./skjemavern";
import {
  ERFARING,
  etikett as finnEtikett,
  FAGFELT,
  JANEI,
  OPPSTART,
  PROGRAMVARE,
  type Soknad,
} from "./soknad";
import { hortEtikett } from "@/lib/hortomoss";

export type Lead = {
  navn: string;
  epost: string;
  bedrift: string;
  telefon: string;
  melding: string;
  side: string;
  /** Normalisert nettside, `https://…`. Tom hvis ingen er oppgitt eller utledet. */
  nettside: string;
  /** Sant når nettsiden er utledet av e-postdomenet, ikke skrevet inn. */
  nettsideUtledet: boolean;
  /** Hvor besøkende kom fra. Se lib/kilde.ts. Tom hvis ukjent. */
  kilde: string;
  /**
   * Det leadet SELV sier om hvor de hørte om oss, fra nedtrekket i
   * skjemaet. HubSpot-verdien, ikke etiketten — se lib/hortomoss.ts.
   *
   * TOM ER ET GYLDIG SVAR. Feltet er valgfritt, og et Meta-lead har det
   * ikke i det hele tatt. Ikke det samme som `kilde`, som er målt av oss.
   */
  hortOmOss?: string;
};

const MOTTAKER = process.env.LEAD_MOTTAKER ?? "pal@reflektor.no";

/**
 * Avsender. `onboarding@resend.dev` fungerer uten å røre DNS, men kan kun
 * sende til adressen Resend-kontoen er registrert på. Skal leads gå til flere
 * mottakere, må et eget domene verifiseres i Resend – det krever DNS-oppføringer
 * for e-post, ikke for nettstedet, og flytter altså ikke reflektor.no.
 */
const AVSENDER =
  process.env.LEAD_AVSENDER ?? "Reflektor <onboarding@resend.dev>";

/**
 * Emnet på varselet. Fast streng, bestilt av Pål 03.10.2026.
 *
 * HER STO NAVN OG BEDRIFT. De er tatt ut fordi emnet nå skal være
 * gjenkjennelig på ett blikk og sorterbart i innboksen — hvem det er, står
 * på første linje i meldingen. Et emne som varierer kan ikke filtreres på.
 */
export const VARSEL_EMNE = "NYTT LEAD fra reflektor.no";

/**
 * Emnet på Meta-varselet.
 *
 * SAMME FORM SOM NETTSIDEVARSELET, med kilden i stedet for domenet, så de
 * to kan skilles på ett blikk og filtreres hver for seg. Teksten er den
 * HubSpot-arbeidsflyten brukte, beholdt med vilje: Pål har allerede regler
 * og vaner knyttet til den.
 */
export const META_VARSEL_EMNE = "NYTT LEAD fra Meta";
/** Emnet når leadfilteret ikke kunne avgjøre. Bestilt av Pål 12.10.2026. */
export const META_USIKKER_EMNE = "USIKKERT LEAD fra Meta";

/**
 * Emnet på LinkedIn-varselet. Bestilt av Pål 09.11.2026.
 *
 * TREDJE KANAL, SAMME FORM. «NYTT LEAD fra reflektor.no», «… fra Meta»,
 * «… fra LinkedIn» — Pål filtrerer på prefikset, og et emne som bryter
 * mønsteret ville falt utenfor reglene han alt har.
 */
export const LINKEDIN_VARSEL_EMNE = "NYTT LEAD fra LinkedIn";

/**
 * Det som kan skille Meta-varselet fra nettsidevarselet.
 *
 * MALEN ER DEN SAMME, OG DET ER HELE POENGET. HubSpot-varselet for Meta
 * hadde fast tekst om «neste hverdag kl. 09:00», ingen avbryt-knapp og rå
 * verdier som «nei,_ikke_nå». Pål skal lese ett format, ikke to.
 */
export type Varselvalg = {
  /** Rader som legges inn etter Bedrift. Meta-svarene. */
  ekstraRader?: [string, string][];
  /**
   * Utelater Nettside-raden og Behov-blokken. Meta-skjemaet har ingen av
   * dem, og en rad som alltid står tom er en rad Pål må lese forbi.
   */
  utenNettsideOgBehov?: boolean;
  /**
   * Møtetidspunktet, når personen allerede har booket. Da erstatter én
   * linje hele oppfølgingsblokken: det er ikke sendt noen e-post, og det
   * finnes ingen påminnelse å avbryte.
   */
  moteBooket?: Date | null;
  /**
   * Gjør varselet til et MØTEVARSEL i stedet for et leadvarsel.
   *
   * FORSKJELLEN ER HVA SOM ALT HAR SKJEDD. Et leadvarsel handler om noen
   * som har tatt kontakt og som Pål bør rekke å ringe. Et møtevarsel
   * handler om et møte som ER avtalt — da er «Avsender» feil ord, «har
   * allerede booket» en merkelig måte å si det på, og en oppfordring om å
   * ringe for å booke rent tøv.
   */
  moteVarsel?: boolean;
  /**
   * Treffene fra spam-scoren, når innsendingen ble flagget (score 1–2).
   *
   * EN FLAGGET INNSENDING SLIPPES GJENNOM, men Pål skal se hvorfor den så
   * rar ut før han ringer. Tom liste eller utelatt betyr at ingenting
   * slo ut — se lib/spam.ts.
   */
  spamTreff?: string[];
  /**
   * En advarsel i klartekst, på samme plass som spam-linja.
   *
   * LAGT TIL 12.10.2026 FOR DE USIKRE META-LEADENE. Et usikkert lead er
   * ikke spam og skal ikke merkes som det, men grunnen må stå øverst: Pål
   * skal se på én linje hvorfor maskinen ikke turte å sende noe.
   *
   * SLÅR AV OPPFØLGINGSBLOKKEN, akkurat som spam-treffene. Et varsel som
   * lover presentasjon og påminnelse for et lead som ikke får noen av dem,
   * er verre enn ingen linje.
   */
  advarsel?: string;
};

/**
 * Emnet, med leadet i det.
 *
 * GMAIL TRÅDET VARSLENE SAMMEN. Alle hadde samme emne, og da legger Gmail
 * dem i én samtale og skjuler linjene som er like forrige melding bak «…»
 * på mobil. Linjen om presentasjon og påminnelse — den Pål leser for å vite
 * hvor lang tid han har på å ringe — var nettopp en slik linje.
 *
 * PREFIKSET STÅR URØRT FØRST. Leadsjekken søker på det, og et emne som
 * begynner et annet sted ville gjort søket blindt.
 *
 * NAVN, SÅ BEDRIFT I PARENTES. Mangler bedriften, står navnet alene;
 * mangler navnet, står e-postadressen. Et emne som slutter med « – ()» ser
 * ødelagt ut, og et emne uten noe å skille på tråder igjen.
 */
export function varselEmne(prefiks: string, lead: Lead): string {
  const navn = lead.navn.trim() || lead.epost.trim();
  const bedrift = lead.bedrift.trim();
  if (!navn) return prefiks;
  return `${prefiks} – ${navn}${bedrift ? ` (${bedrift})` : ""}`;
}

/** Escaper de fire tegnene som kan bryte ut av HTML-en i e-posten. */
function esc(tekst: string): string {
  return tekst
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const TOM = "–";

/**
 * Varselet til Pål.
 *
 * REKKEFØLGEN OG ETIKETTENE ER PÅLS, ORDRETT, og de skal ikke pyntes på:
 *
 *   Avsender · Mobilnummer · E-post · Bedrift · Nettside · Behov
 *
 * Han ringer leads samme dag. Derfor står mobilnummeret på linje to, før
 * e-posten, og derfor er de tre kontaktveiene lenker: ett trykk på telefon
 * i stedet for merk, kopier, lim inn.
 *
 * INGEN KILDE, INGEN SIDE, INGEN TEKNISK INFORMASJON. Det sto her før og er
 * tatt ut med vilje. Alt det ligger i HubSpot, der det hører hjemme, og
 * hvert felt i denne e-posten er et felt Pål må lese forbi for å finne
 * telefonnummeret.
 *
 * BEHOVET STÅR TIL SLUTT og med linjeskiftene i behold. Det er det eneste
 * feltet som kan være langt, og `white-space: pre-wrap` er det som gjør at
 * avsnitt forblir avsnitt.
 */
export function varsel(
  lead: Lead,
  sendt: Date = new Date(),
  /**
   * Sant når innsendingen til HubSpot feilet, også etter forsøket uten
   * «website». Da er varselet det ENESTE stedet leadet finnes, og leadet
   * får heller ingen automatisk e-post med presentasjon og bookinglenke —
   * arbeidsflyten starter på en kontakt som aldri ble opprettet.
   */
  hubspotFeilet = false,
  valg: Varselvalg = {},
): { tekst: string; html: string } {
  const nettside = lead.nettside
    ? lead.nettside + (lead.nettsideUtledet ? " (fra e-post)" : "")
    : TOM;

  /*
    «AVSENDER» ER PÅLS ORD OG STÅR URØRT PÅ LEADVARSELET. I et møtevarsel
    har ingen sendt noe — noen har booket — og da er ordet feil. Rekkefølgen
    på feltene er den samme i begge, så det er fortsatt ett format å lese.
  */
  const navneetikett = valg.moteVarsel ? "Booket av" : "Avsender";

  const rader: [string, string, string][] = [
    [navneetikett, lead.navn || TOM, esc(lead.navn || TOM)],
    [
      "Mobilnummer",
      lead.telefon || TOM,
      lead.telefon
        ? `<a href="tel:${esc(lead.telefon.replace(/[^\d+]/g, ""))}">${esc(lead.telefon)}</a>`
        : TOM,
    ],
    [
      "E-post",
      lead.epost || TOM,
      lead.epost
        ? `<a href="mailto:${esc(lead.epost)}">${esc(lead.epost)}</a>`
        : TOM,
    ],
    ["Bedrift", lead.bedrift || TOM, esc(lead.bedrift || TOM)],
    ...(valg.ekstraRader ?? []).map(
      ([navn, verdi]) =>
        [navn, verdi || TOM, esc(verdi || TOM)] as [string, string, string],
    ),
    ...(valg.utenNettsideOgBehov
      ? []
      : [
          [
            "Nettside",
            nettside,
            lead.nettside
              ? `<a href="${esc(lead.nettside)}">${esc(lead.nettside)}</a>${
                  lead.nettsideUtledet
                    ? ' <span style="color:#6b6258">(fra e-post)</span>'
                    : ""
                }`
              : TOM,
          ] as [string, string, string],
        ]),
  ];

  const behov = valg.utenNettsideOgBehov ? null : lead.melding || TOM;

  /*
    «SKRIV TIL <FORNAVN>», bestilt av Cowork 03.10.2026.

    E-postadressen står allerede som en mailto-lenke i feltlista. Denne
    knappen gjør to ting den ikke gjør: den fyller ut emnet, og den er stor
    nok til å treffes med tommelen. Pål svarer leads fra telefonen, og et
    emne han slipper å finne på selv er ett ledd mindre mellom henvendelsen
    og svaret.

    EMNET ER FAST og formulert fra leadets side — «Henvendelsen din til
    Reflektor» — så den som får svaret kjenner igjen hva det gjelder uten å
    åpne e-posten.

    FORNAVNET ER FØRSTE ORD, kappet og escapet, som i delNavn i hubspot.ts.
    Mangler navnet, står det «Skriv til leadet»: en knapp som sier «Skriv
    til » og ingenting mer, ser ødelagt ut.
  */
  const fornavn = lead.navn.trim().split(/\s+/)[0]?.slice(0, 40) ?? "";
  /*
    EMNET PASSER TIL HVA SOM HAR SKJEDD. «Henvendelsen din til Reflektor»
    er riktig til en som nettopp har tatt kontakt, og feil til en som har
    booket et møte — hun har ikke sendt noen henvendelse.
  */
  const svaremne = valg.moteVarsel
    ? "Møtet vårt"
    : "Henvendelsen din til Reflektor";
  const skriv = serUtSomEpost(lead.epost)
    ? {
        tekst: fornavn ? `Skriv til ${fornavn}` : "Skriv til leadet",
        emne: svaremne,
        lenke: `mailto:${lead.epost}?subject=${encodeURIComponent(svaremne)}`,
      }
    : null;

  /*
    OPPFØLGINGEN, LAGT TIL 04.10.2026.

    HubSpot sender nå selv en e-post med presentasjon og bookinglenke med én
    gang leadet kommer inn, og en påminnelse neste hverdag kl. 09:00. Pål
    skal se tidspunktet her, fordi det er fristen hans: rekker han å ringe
    før den går, booker han møtet selv i stedet for å la en automatisk
    e-post gjøre det.

    STÅR IKKE FOR INTERNE ADRESSER. Arbeidsflyten hopper over
    @reflektor.no, og et varsel som lover en påminnelse som aldri kommer, er
    verre enn ingen opplysning. Se lib/paaminnelse.ts.

    KNAPPEN KAN MANGLE. Den krever en signatur, og uten hemmeligheten i
    miljøet lages ingen lenke — se lib/avbrytsignatur.ts. Da står de to
    første linjene alene, og varselet er ellers som før.
  */
  const oppfolging = valg.moteBooket
    ? {
        /*
          HAR PERSONEN ALT BOOKET, er oppfølgingen ikke bare unødvendig —
          den er feil.

          I ET MØTEVARSEL ER MØTET HELE BESKJEDEN, og da sier linjen bare
          når det er. «Har allerede booket» hører hjemme i et leadvarsel,
          der poenget er at personen rakk å booke før Pål rakk å ringe —
          og der er «ingen automatisk e-post sendt» en opplysning han
          trenger. I et møtevarsel er den samme setningen støy om noe som
          aldri skulle skjedd.

          INGEN OPPFORDRING OM Å RINGE FOR Å BOOKE. Den sto her i begge
          tilfellene og var feil i begge: møtet ER booket. Linjen fantes
          for å slå den automatiske e-posten i tid, og det løpet er over.
          Fanget av Pål 06.10.2026.
        */
        linje: valg.moteVarsel
          ? `Møte ${osloTekst(valg.moteBooket)}.`
          : `Har allerede booket møte ${osloTekst(valg.moteBooket)}. Ingen automatisk e-post sendt.`,
        ring: null,
        lenke: null,
      }
    : !hubspotFeilet &&
        !valg.spamTreff?.length &&
        !valg.advarsel &&
        faarPaaminnelse(lead.epost)
      ? {
          /*
            INGEN KONTAKT, INGEN OPPFØLGING. `!hubspotFeilet` kom til
            06.10.2026. Feilet innsendingen til HubSpot, finnes det ingen
            kontakt for arbeidsflyten å starte på — og da sto varselet og
            lovet «presentasjon og møtelink sendt» rett under advarselen om
            at leadet IKKE ble lagret. To motstridende påstander i samme
            e-post, der den ene er usann.

            LINJEN SIER HVA SOM FAKTISK SKJER, OGSÅ OM NATTEN. Fra
            04.10.2026 sendes e-posten bare mellom 07 og 21; kommer leadet
            utenom, ligger den i kø til neste morgen kl. 08:00. Da skal det
            ikke stå «sendt» her. Pål leser denne linjen for å vite hvor
            lang tid han har på å ringe først, og en linje som lover noe
            som ikke har skjedd, er verre enn ingen linje.

            PÅMINNELSEN REGNES FRA DEN FAKTISKE SENDETIDEN, ikke fra
            innsendingen. Et lead som kommer lørdag kl. 23 får e-posten
            søndag kl. 08, og påminnelsen mandag — ikke søndag.
          */
          linje: venterPaaVinduet(sendt)
            ? `Presentasjon og møtelink sendes ${osloTekst(planlagtSending(sendt))}. Påminnelse sendes ${paaminnelseTekst(planlagtSending(sendt))}.`
            : `Generisk Canva-presentasjon og møtelink sendt. Påminnelse sendes ${paaminnelseTekst(sendt)}.`,
          ring: "Ring ASAP for å booke møte personlig." as string | null,
          lenke: avbrytLenke(lead.epost),
        }
      : null;

  /*
    ADVARSELEN STÅR ØVERST, før navnet. Den er det eneste i e-posten som
    krever en handling av Pål utover å ringe: leadet må legges inn i HubSpot
    for hånd, ellers finnes det bare her.
  */
  const advarsler = [
    /*
      SPAM-ADVARSELEN STÅR ØVERST, bestilt 11.10.2026. En flagget
      innsending er sluppet gjennom med vilje — scoren var 1 eller 2, og
      det er for lite til å kaste en mulig kunde — men Pål skal se hva
      som så rart ut før han bruker tid på den. Treffene står i klartekst
      og ikke som et tall: «utenlandsk-telefon» sier noe, «score 2» gjør
      det ikke.
    */
    ...(valg.spamTreff?.length
      ? [`⚠ Mulig spam (${valg.spamTreff.join(", ")}) – sjekk før oppfølging`]
      : []),
    /* Fritekst-advarselen, lagt til 12.10.2026. Se `advarsel` i Varselvalg. */
    ...(valg.advarsel ? [valg.advarsel] : []),
    ...(hubspotFeilet
      ? ["⚠ Leadet ble IKKE lagret i HubSpot. Legg det inn manuelt."]
      : []),
  ];

  const tekst = [
    ...(advarsler.length ? [...advarsler, ""] : []),
    ...rader.map(([navn, verdi]) => `${navn}: ${verdi}`),
    ...(behov === null ? [] : ["Behov:", behov]),
    ...(skriv
      ? ["", `${skriv.tekst}: ${lead.epost} (emne: ${skriv.emne})`]
      : []),
    ...(oppfolging
      ? [
          "",
          oppfolging.linje,
          ...(oppfolging.ring ? ["", oppfolging.ring] : []),
          ...(oppfolging.lenke
            ? ["", `Avbryt påminnelse: ${oppfolging.lenke}`]
            : []),
        ]
      : []),
  ].join("\n");

  const html = [
    '<div style="font-family:system-ui,-apple-system,Segoe UI,sans-serif;font-size:16px;line-height:1.6;color:#2a2521">',
    ...advarsler.map(
      (a) =>
        `<p style="margin:0 0 20px;padding:14px 16px;background:#fdece9;border-left:4px solid #d8441f;border-radius:4px"><strong>${esc(a)}</strong></p>`,
    ),
    '<table cellpadding="0" cellspacing="0" border="0" style="font-size:16px;line-height:1.6">',
    ...rader.map(
      ([navn, , verdi]) =>
        `<tr><td style="padding:0 16px 6px 0;color:#6b6258;white-space:nowrap">${navn}</td><td style="padding:0 0 6px">${verdi}</td></tr>`,
    ),
    "</table>",
    ...(behov === null
      ? []
      : [
          '<p style="margin:20px 0 4px;color:#6b6258">Behov:</p>',
          `<p style="white-space:pre-wrap;margin:0">${esc(behov)}</p>`,
        ]),
    ...(skriv
      ? [
          /*
            SEKUNDÆR KNAPP, med ramme og uten fyll. Den primære handlingen i
            denne e-posten er å RINGE — det står med fete typer lenger nede —
            og to like knapper ville sagt at de to er like viktige.
          */
          `<p style="margin:20px 0 0"><a href="${esc(skriv.lenke)}" style="display:inline-block;padding:13px 20px;border:1px solid #d6cfc6;border-radius:8px;color:#2a2521;text-decoration:none">${esc(skriv.tekst)}</a></p>`,
        ]
      : []),
    ...(oppfolging
      ? [
          `<p style="margin:24px 0 0">${esc(oppfolging.linje)}</p>`,
          ...(oppfolging.ring
            ? [
                `<p style="margin:16px 0 0"><strong>${esc(oppfolging.ring)}</strong></p>`,
              ]
            : []),
          ...(oppfolging.lenke
            ? [
                /*
                  KNAPPEN ER EN LENKE SOM SER UT SOM EN KNAPP, og det er
                  ikke en forenkling: e-postklienter kjører ikke skript, og
                  en <button> i en e-post gjør ingenting. Padding og
                  bakgrunn på en <a> er den eneste knappen som finnes her.

                  MÅLET ER TOMMELEN PÅ EN TELEFON. 14 px loddrett padding
                  gir en flate på rundt 46 px, som er over Apples
                  anbefalte 44.
                */
                `<p style="margin:20px 0 0"><a href="${esc(oppfolging.lenke)}" style="display:inline-block;padding:14px 22px;background:#d8441f;color:#fff;text-decoration:none;border-radius:8px;font-weight:600">Avbryt påminnelse</a></p>`,
              ]
            : []),
        ]
      : []),
    "</div>",
  ].join("");

  return { tekst, html };
}

/** Hvor lenge vi venter før forsøk nummer to. */
const NYTT_FORSOK_MS = 2000;

/**
 * Selve utsendingen.
 *
 * ETT FORSØK TIL ETTER TO SEKUNDER, lagt til 04.10.2026. Resend svarer av
 * og til 429 eller 5xx i et øyeblikk, og et lead som forsvinner fordi
 * nettverket hikstet er et lead vi aldri får vite om at vi mistet. To
 * sekunder er nok til at et kortvarig avbrudd er over, og kort nok til at
 * `after()` ikke rekker å bli avbrutt.
 *
 * BARE ETT FORSØK TIL. Er Resend nede, er de nede — flere forsøk ville bare
 * holdt en serverinstans åpen uten å endre utfallet, og feilen skal fram i
 * loggen i stedet.
 */
async function send(opp: {
  til: string;
  emne: string;
  tekst: string;
  html: string;
  svarTil?: string;
}): Promise<void> {
  const nokkel = process.env.RESEND_API_KEY;

  if (!nokkel) {
    /*
     * INNHOLDET LOGGES IKKE. Her sto hele leadet som JSON — navn, e-post og
     * telefon i klartekst i Vercel-loggen. Loggen er tilgangsstyrt, men
     * personopplysninger skal ikke ligge der uansett.
     */
    console.error(
      `[lead] RESEND_API_KEY mangler – «${opp.emne}» ble IKKE sendt.`,
    );
    return;
  }

  /*
    EGEN MESSAGE-ID, OG INGEN In-Reply-To ELLER References.

    Varslene skal ALDRI havne i samme tråd. Emnet er nå unikt per lead, og
    det er hovedgrepet — men en egen Message-ID gjør det eksplisitt i stedet
    for å stole på at Resend setter en.

    HEADEREN DROPPES HVIS RESEND IKKE VIL HA DEN. Et varsel som ikke kommer
    fram er verre enn et varsel i feil tråd, så avviser Resend forsendelsen
    med en 4xx, prøves den på nytt uten egne headere. Se under.
  */
  const meldingsId = `<${randomUUID()}@reflektor.no>`;

  const forsok = (medHodet: boolean) =>
    fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${nokkel}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: AVSENDER,
        to: [opp.til],
        ...(medHodet
          ? {
              headers: {
                "Message-ID": meldingsId,
                /* Gmail bruker denne til å holde meldinger fra hverandre. */
                "X-Entity-Ref-ID": meldingsId,
              },
            }
          : {}),
        /*
         * `reply_to` utelates når adressen ikke ser ut som en adresse:
         * e-posten skal komme fram uansett, og en ugyldig verdi gir 422 fra
         * Resend og dermed ingen e-post i det hele tatt.
         */
        ...(opp.svarTil && serUtSomEpost(opp.svarTil)
          ? { reply_to: opp.svarTil }
          : {}),
        subject: opp.emne,
        text: opp.tekst,
        html: opp.html,
      }),
    });

  let avvisteHodet = false;
  try {
    const forste = await forsok(true);
    if (forste.ok) return;
    /*
      4xx BETYR AT RESEND IKKE LIKTE DET VI SENDTE, og det eneste nye her er
      headerne. Da er neste forsøk uten dem — og logglinjen sier det, så
      ingen leter etter en nettverksfeil som ikke finnes.
    */
    if (forste.status >= 400 && forste.status < 500) {
      avvisteHodet = true;
      console.error(
        `[lead] Resend avviste egne headere (${forste.status}). Prøver uten.`,
      );
    }
  } catch {
    // Nettverksfeil teller som et mislykket forsøk. Vi prøver igjen under.
  }

  await new Promise((r) => setTimeout(r, NYTT_FORSOK_MS));

  const andre = await forsok(!avvisteHodet);
  if (andre.ok) return;

  const detaljer = await andre.text().catch(() => "");
  throw new Error(`Resend svarte ${andre.status}: ${detaljer}`);
}

/**
 * Varselet til Pål.
 *
 * KASTER IKKE LENGER, endret 04.10.2026. Den logger i stedet — tydelig nok
 * til å finnes igjen i Vercel-loggen.
 *
 * NAVN OG E-POST STÅR I LOGGLINJEN, og det er et bevisst unntak fra regelen
 * om at personopplysninger ikke skal logges. Bestilt av Pål 04.10.2026.
 * Grunnen er at linjen BARE skrives når e-posten har feilet to ganger: da
 * er loggen det eneste stedet leadet finnes, og et lead ingen vet om er
 * verre enn en logglinje med et navn i.
 */
export async function sendLeadPaEpost(
  lead: Lead,
  opp: { hubspotFeilet?: boolean; spamTreff?: string[] } = {},
): Promise<void> {
  const { tekst, html } = varsel(lead, new Date(), opp.hubspotFeilet ?? false, {
    spamTreff: opp.spamTreff,
    /*
      «HØRTE OM OSS» STÅR ALLTID, OGSÅ NÅR DET ER TOMT — bestilt av Pål
      06.11.2026, ordrett: «Står det tomt, skriv ikke svart».

      Det bryter med regelen rett over om at en rad som alltid kan stå tom
      er en rad Pål må lese forbi, og det er med vilje: her ER tomheten
      opplysningen. «Ikke svart» på et lead fra Google forteller noe annet
      enn ingen rad i det hele tatt.
    */
    ekstraRader: [["Hørte om oss", hortEtikett(lead.hortOmOss ?? "")]],
  });
  try {
    await send({
      til: MOTTAKER,
      emne: varselEmne(VARSEL_EMNE, lead),
      tekst,
      html,
      svarTil: lead.epost,
    });
  } catch (feil) {
    console.error("LEADVARSEL FEILET", {
      navn: lead.navn,
      epost: lead.epost,
      side: lead.side,
      feil,
    });
    throw feil;
  }
}

/**
 * Varselet for et Meta-lead.
 *
 * HVORFOR DET SENDES HERFRA OG IKKE FRA HUBSPOT. Arbeidsflyten «Nytt lead –
 * inbound» sendte sitt eget varsel med fast tekst om «neste hverdag kl.
 * 09:00», uten knapp for å avbryte påminnelsen, uten «Skriv til»-knapp, og
 * med Metas rå verdier («nei,_ikke_nå») rett i e-posten. Pål fikk altså to
 * ulike formater avhengig av hvor leadet kom fra. Nå er malen én.
 *
 * KASTER VIDERE. Den som kaller, bruker det til å la være å merke kontakten
 * som ferdig behandlet, slik at neste kjøring prøver igjen. Et Meta-lead
 * uten varsel er et lead Pål ikke vet om.
 */
export async function sendMetaVarsel(opp: {
  navn: string;
  epost: string;
  bedrift: string;
  telefon: string;
  /** Svarene fra Meta-skjemaet, allerede vasket for understreker. */
  metasvar: { etikett: string; verdi: string }[];
  /**
   * Behovsteksten og nettsiden fra v3-skjemaet (publisert 12.10.2026).
   *
   * DE GÅR INN DER DE HØRER: behovet som Behov-blokken, nettsiden som
   * Nettside-raden — samme plass som for et nettsidelead. Her sto det før
   * at Meta-skjemaet ikke hadde noen av dem, og det var sant til i dag.
   */
  behov?: string;
  nettside?: string;
  /** Satt hvis personen allerede har booket møte. */
  moteBooket?: Date | null;
  sendt?: Date;
  /**
   * Grunnen leadfilteret ikke kunne avgjøre, når utfallet ble «usikker».
   *
   * SATT GIR ET ANNET EMNE OG EN ADVARSEL ØVERST, og ingen lovnad om
   * presentasjon eller påminnelse — for den går ikke. Se lib/leadfilter.ts.
   */
  usikker?: string;
}): Promise<void> {
  await sendKanalvarsel({
    ...opp,
    kanal: "Meta",
    emne: opp.usikker ? META_USIKKER_EMNE : META_VARSEL_EMNE,
    ekstraRader: opp.metasvar.map((m) => [m.etikett, m.verdi]),
  });
}

/**
 * Varselet til Pål for et LinkedIn-lead. Bestilt 09.11.2026.
 *
 * SAMME MAL SOM META, OG DET ER HELE POENGET — samme grunn som sto da
 * Meta-varselet ble vårt i stedet for HubSpots: Pål skal lese ett format,
 * ikke tre. Forskjellen er emnet og de to radene skjemaet gir.
 *
 * DE TO RADENE STÅR ALLTID, OGSÅ TOMME. Meta-svarene faller ut når de er
 * tomme, fordi de varierer fra skjema til skjema. Disse to spør LinkedIn-
 * skjemaet om hver gang, og en tom rad er da en opplysning: feltet ble
 * ikke besvart. Bestillingen sier det rett ut — «felt uten verdi vises
 * som «–»».
 *
 * «ET ENKELTPROSJEKT» ENDRER INGENTING I E-POSTEN. Leadet får e-post 1
 * som alle andre, og svaret står i varselet så Pål ser det før han ringer.
 * Bestilt slik 09.11.2026.
 */
export async function sendLinkedinVarsel(opp: {
  navn: string;
  epost: string;
  bedrift: string;
  telefon: string;
  /** `jobtitle` fra LinkedIn-profilen. */
  stillingstittel: string;
  /** Svaret på «Hva er mest aktuelt for dere?». */
  aktuelt: string;
  behov?: string;
  nettside?: string;
  moteBooket?: Date | null;
  sendt?: Date;
}): Promise<void> {
  await sendKanalvarsel({
    ...opp,
    kanal: "LinkedIn",
    emne: LINKEDIN_VARSEL_EMNE,
    ekstraRader: [
      ["Stillingstittel", opp.stillingstittel],
      ["Hva er mest aktuelt for dere?", opp.aktuelt],
    ],
  });
}

/**
 * Det Meta- og LinkedIn-varselet har felles, som er alt annet enn emnet
 * og radene.
 *
 * SKILT UT 09.11.2026 DA LINKEDIN KOM TIL. To kopier av den samme
 * oppsettsjobben er to steder «har allerede booket»-linja kan bli
 * forskjellig, og det er nettopp den linja som avgjør om Pål ringer.
 */
async function sendKanalvarsel(opp: {
  navn: string;
  epost: string;
  bedrift: string;
  telefon: string;
  kanal: string;
  emne: string;
  ekstraRader: [string, string][];
  behov?: string;
  nettside?: string;
  moteBooket?: Date | null;
  sendt?: Date;
  usikker?: string;
}): Promise<void> {
  const lead: Lead = {
    navn: opp.navn,
    epost: opp.epost,
    bedrift: opp.bedrift,
    telefon: opp.telefon,
    melding: opp.behov?.trim() ?? "",
    side: opp.kanal,
    nettside: opp.nettside?.trim() ?? "",
    nettsideUtledet: false,
    kilde: opp.kanal,
  };

  const { tekst, html } = varsel(lead, opp.sendt ?? new Date(), false, {
    ekstraRader: opp.ekstraRader,
    /*
      RADENE SKJULES BARE NÅR DE ER TOMME. v2-skjemaet spurte ikke om
      behov eller nettside, og da er en rad som alltid står tom en rad Pål
      må lese forbi. v3 spør om begge, og da skal de stå.
    */
    utenNettsideOgBehov: !lead.melding && !lead.nettside,
    moteBooket: opp.moteBooket ?? null,
    ...(opp.usikker
      ? { advarsel: `⚠ Usikkert lead – ${opp.usikker}. Ingen e-post sendt.` }
      : {}),
  });

  try {
    await send({
      til: MOTTAKER,
      emne: varselEmne(opp.emne, lead),
      tekst,
      html,
      svarTil: opp.epost,
    });
  } catch (feil) {
    console.error(`${opp.kanal.toUpperCase()}-LEADVARSEL FEILET`, {
      navn: opp.navn,
      epost: opp.epost,
      feil,
    });
    throw feil;
  }
}

/* ──────────── VARSELET NÅR NOEN BOOKER MØTE (06.10.2026) ────────────── */

/**
 * Varselet Pål får når noen har booket et møte.
 *
 * HVORFOR VI SENDER DET SELV. HubSpot sender alt et varsel — «Du har blitt
 * booket av: …» — men emnet er fast og sier ingenting om hvor møtet kom
 * fra. Pål leser dette på mobil og skal se på én linje om det er Impact
 * Motion som har skaffet møtet eller om det kom inn av seg selv. Det er
 * også skillet fakturaen bygger på.
 *
 * MALEN ER DEN SAMME SOM LEADVARSELET, og det er med vilje: Pål skal lese
 * ett format. `moteBooket` gjør at oppfølgingsblokken byttes ut med
 * møtetidspunktet og «ring ASAP» — det er allerede slik varselet ser ut når
 * et lead har booket.
 *
 * KASTER IKKE. Et varsel som ikke kom fram skal ikke stoppe jobben som
 * rydder avtaler. Logglinjen kan finnes igjen.
 */
export async function sendMoteVarsel(opp: {
  emne: string;
  navn: string;
  epost: string;
  bedrift: string;
  telefon: string;
  moteBooket: Date | null;
  sendt?: Date;
}): Promise<boolean> {
  const lead: Lead = {
    navn: opp.navn,
    epost: opp.epost,
    bedrift: opp.bedrift,
    telefon: opp.telefon,
    melding: "",
    side: "booking",
    nettside: "",
    nettsideUtledet: false,
    kilde: opp.emne,
  };

  const { tekst, html } = varsel(lead, opp.sendt ?? new Date(), false, {
    utenNettsideOgBehov: true,
    moteBooket: opp.moteBooket,
    moteVarsel: true,
  });

  try {
    await send({
      til: MOTTAKER,
      emne: varselEmne(opp.emne, lead),
      tekst,
      html,
      svarTil: opp.epost,
    });
    return true;
  } catch (feil) {
    console.error("MØTEVARSEL FEILET", { epost: opp.epost, feil });
    return false;
  }
}

/* ──────────────── SØKNAD PÅ STILLING (30.11.2026) ───────────────────── */

/** Emnet på søknadsvarselet. Eget prefiks, så det kan filtreres for seg. */
export const SOKNAD_EMNE = "NY SØKNAD";

/**
 * Varselet til Pål når noen søker på jobb.
 *
 * EGEN MAL, IKKE LEADVARSELET. Et lead er noen som vil kjøpe; en søker er
 * noen som vil ansettes. «Avsender», «Behov», «Påminnelse sendes» og
 * «Ring ASAP for å booke møte» gir ingen mening her, og en mal som later
 * som om de to er det samme ville gjort begge dårligere.
 *
 * ───────────────────── DEN VIKTIGE REGELEN I DENNE FILA ──────────────────
 *
 * BARE LENKER TIL KJENTE VERTER BLIR KLIKKBARE. Instagram, YouTube, Vimeo,
 * Google Drive og Dropbox er sjekket mot hver sin liste i jobblenker.ts, og
 * de rendres som lenker. Porteføljefeltet kan peke hvor som helst, og det
 * rendres derfor som REN TEKST — adressen står der i sin helhet, men den er
 * ikke ett klikk unna.
 *
 * Det er ikke overdreven forsiktighet. Et søknadsskjema er den enkleste
 * måten å få en daglig leder til å åpne en adresse en fremmed har valgt,
 * og forskjellen mellom å klikke og å kopiere er at man leser adressen
 * underveis.
 */
export async function sendSoknadVarsel(opp: {
  soknad: Soknad;
  moterKravene: boolean;
}): Promise<void> {
  const s = opp.soknad;

  const liste = (verdier: string[], fra: typeof FAGFELT) =>
    verdier.map((v) => finnEtikett(v, fra)).join(", ") || TOM;

  const rader: [string, string, string][] = [
    ["Navn", s.navn, esc(s.navn)],
    [
      "Mobilnummer",
      s.telefon,
      `<a href="tel:${esc(s.telefon.replace(/[^\d+]/g, ""))}">${esc(s.telefon)}</a>`,
    ],
    ["E-post", s.epost, `<a href="mailto:${esc(s.epost)}">${esc(s.epost)}</a>`],
    ["Bosted", s.bosted, esc(s.bosted)],
    ["Norsk", finnEtikett(s.norsk, JANEI), esc(finnEtikett(s.norsk, JANEI))],
    [
      "Engelsk",
      finnEtikett(s.engelsk, JANEI),
      esc(finnEtikett(s.engelsk, JANEI)),
    ],
    [
      "Førerkort B",
      finnEtikett(s.forerkort, JANEI),
      esc(finnEtikett(s.forerkort, JANEI)),
    ],
    [
      "Frilans",
      finnEtikett(s.frilans, ERFARING),
      esc(finnEtikett(s.frilans, ERFARING)),
    ],
    ["Byrå", finnEtikett(s.byra, ERFARING), esc(finnEtikett(s.byra, ERFARING))],
    ["Gjør selv", liste(s.fagfelt, FAGFELT), esc(liste(s.fagfelt, FAGFELT))],
    [
      "Programvare",
      liste(s.programvare, PROGRAMVARE),
      esc(liste(s.programvare, PROGRAMVARE)),
    ],
    [
      "Kan begynne",
      finnEtikett(s.oppstart, OPPSTART),
      esc(finnEtikett(s.oppstart, OPPSTART)),
    ],
    ["Lønnsønske", s.lonn || TOM, esc(s.lonn || TOM)],
  ];

  /*
    KRAVLINJA ØVERST. Pål leser dette på telefon, og det første han vil vite
    er om de fem kravene er møtt. Den sier ALDRI at søknaden er avvist —
    skjemaet sender alt — bare hva avkryssingene sier.
  */
  const kravlinje = opp.moterKravene
    ? "✓ Møter språk- og førerkortkravene"
    : "⚠ Mangler ett eller flere av kravene (norsk, engelsk, førerkort)";

  const tekst = [
    kravlinje,
    "",
    ...rader.map(([navn, verdi]) => `${navn}: ${verdi}`),
    "",
    "Arbeid:",
    ...(s.lenker.length
      ? s.lenker.map((l) => `  ${l.etikett}: ${l.url}`)
      : [`  ${TOM}`]),
    ...(s.avvisteLenker.length
      ? [
          "",
          "Avviste adresser:",
          ...s.avvisteLenker.map((a) => `  ${a.etikett}: ${a.grunn}`),
        ]
      : []),
    "",
    "Om arbeidet:",
    s.tekst,
  ].join("\n");

  const lenkerad = (l: (typeof s.lenker)[number]) =>
    l.trygg
      ? `<tr><td style="padding:0 16px 6px 0;color:#6b6258;white-space:nowrap">${esc(l.etikett)}</td><td style="padding:0 0 6px"><a href="${esc(l.url)}">${esc(l.url)}</a></td></tr>`
      : /*
          IKKE KLIKKBAR. Porteføljefeltet godtar alle verter, og en adresse
          vi ikke kjenner skal leses før den åpnes. Verten står med fete
          typer, så det første øyet treffer er hvor lenka går.
        */
        `<tr><td style="padding:0 16px 6px 0;color:#6b6258;white-space:nowrap">${esc(l.etikett)}</td><td style="padding:0 0 6px"><span style="word-break:break-all">${esc(l.url)}</span><br><span style="color:#6b6258;font-size:14px">Ukjent vert — <strong>${esc(l.vert)}</strong>. Kopier adressen hvis du vil åpne den.</span></td></tr>`;

  const html = [
    '<div style="font-family:system-ui,-apple-system,Segoe UI,sans-serif;font-size:16px;line-height:1.6;color:#2a2521">',
    opp.moterKravene
      ? `<p style="margin:0 0 20px;padding:14px 16px;background:#eef6ee;border-left:4px solid #3f7d44;border-radius:4px"><strong>${esc(kravlinje)}</strong></p>`
      : `<p style="margin:0 0 20px;padding:14px 16px;background:#fdece9;border-left:4px solid #d8441f;border-radius:4px"><strong>${esc(kravlinje)}</strong></p>`,
    '<table cellpadding="0" cellspacing="0" border="0" style="font-size:16px;line-height:1.6">',
    ...rader.map(
      ([navn, , verdi]) =>
        `<tr><td style="padding:0 16px 6px 0;color:#6b6258;white-space:nowrap">${navn}</td><td style="padding:0 0 6px">${verdi}</td></tr>`,
    ),
    "</table>",
    '<p style="margin:24px 0 4px;color:#6b6258">Arbeid:</p>',
    '<table cellpadding="0" cellspacing="0" border="0" style="font-size:16px;line-height:1.6">',
    ...s.lenker.map(lenkerad),
    "</table>",
    ...(s.avvisteLenker.length
      ? [
          '<p style="margin:20px 0 4px;color:#6b6258">Avviste adresser:</p>',
          '<ul style="margin:0;padding-left:20px;color:#6b6258;font-size:14px">',
          ...s.avvisteLenker.map(
            (a) => `<li>${esc(a.etikett)}: ${esc(a.grunn)}</li>`,
          ),
          "</ul>",
        ]
      : []),
    '<p style="margin:24px 0 4px;color:#6b6258">Om arbeidet:</p>',
    `<p style="white-space:pre-wrap;margin:0">${esc(s.tekst)}</p>`,
    `<p style="margin:24px 0 0"><a href="mailto:${esc(s.epost)}?subject=${encodeURIComponent("Søknaden din til Reflektor")}" style="display:inline-block;padding:13px 20px;border:1px solid #d6cfc6;border-radius:8px;color:#2a2521;text-decoration:none">Svar ${esc(s.navn.trim().split(/\s+/)[0]?.slice(0, 40) ?? "søkeren")}</a></p>`,
    "</div>",
  ].join("");

  try {
    await send({
      til: MOTTAKER,
      emne: `${SOKNAD_EMNE} – ${rensEnLinje(s.navn) || s.epost}`,
      tekst,
      html,
      svarTil: s.epost,
    });
  } catch (feil) {
    console.error("SØKNADSVARSEL FEILET", { epost: s.epost, feil });
    throw feil;
  }
}
