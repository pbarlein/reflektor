"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { Knapp } from "./Knapp";
import { jobb } from "@/content/jobb";
import { lesLenke } from "@/lib/jobblenker";
import {
  ERFARING,
  FAGFELT,
  JANEI,
  LENKEFELT,
  OPPSTART,
  PROGRAMVARE,
  SOKNADSGRENSER,
  type Mangel,
} from "@/lib/soknad";

/**
 * Søknadsskjemaet.
 *
 * ─────────────────────────── HVORDAN DET ER BYGGET ───────────────────────
 *
 * ÉN SPALTE, ÉN SIDE, FIRE BOLKER. Enkeltspalteskjemaer fylles ut raskere
 * enn flerspaltede, og et skjema som deles i steg vinner først når det er
 * langt nok til å skremme — her er det korte valg hele veien, og et steg
 * som skjuler halve skjemaet ville skjult at det snart er slutt.
 *
 * KRAVENE STÅR FØRST. Den som ikke har førerkort skal få vite det på de
 * første ti sekundene, ikke etter å ha skrevet en fritekst. Det er også
 * rekkefølgen som gir Pål mest: avkryssingene er det han sorterer på.
 *
 * DET VALGFRIE ER MERKET, IKKE DET PÅKREVDE. Nesten alt her er påkrevd, og
 * «(påkrevd)» på tolv rader er tolv ord som ikke sier noe. Kontaktskjemaet
 * merker motsatt vei, fordi der er det motsatt: der er det meste valgfritt.
 *
 * INGEN FILOPPLASTING. Det er et sikkerhetsvalg og et bevisst et: et
 * opplastingsfelt på et offentlig endepunkt er den dyreste måten å ta imot
 * en fremmed fil på, og arbeidet vi vil se ligger uansett på nett. Se
 * lib/jobblenker.ts for hva som skjer med adressene.
 *
 * ─────────────────────── UTEN JAVASCRIPT VIRKER DET ──────────────────────
 *
 * Skjemaet er et vanlig `<form method="post">` mot `/api/soknad`, og uten
 * skript sender nettleseren det selv og får 303 til kvitteringen. Skriptet
 * legger på to ting: feilmeldinger ved feltet i stedet for en tapt
 * utfylling, og en knapp som sier fra at den jobber.
 */

const felt =
  "w-full rounded-interaktiv border border-kant bg-white px-4 py-3 " +
  "text-blekk transition-colors placeholder:text-blekk-svak " +
  "focus:border-aksent focus:outline-none";

const merkelapp = "text-sm font-medium";
const valgfri = (
  <span className="font-normal text-blekk-dempet">(valgfritt)</span>
);

export function Soknadsskjema() {
  const router = useRouter();
  const [lastet, settLastet] = useState(0);
  const [feil, settFeil] = useState<Record<string, string>>({});
  const [sender, settSender] = useState(false);

  /*
    TIDSSTEMPELET SETTES ETTER MONTERING, ikke under rendering. Settes det
    under, blir det bakt inn i HTML-en som sendes fra serveren — og da er
    «tiden siden siden ble lastet» egentlig «tiden siden siden ble bygget».

    I EN TIDSAVBRUDD-TILBAKEKALLING, som i Kontaktskjema: React-kompilatoren
    tillater ikke `setState` rett i effektkroppen.
  */
  useEffect(() => {
    const id = setTimeout(() => settLastet(Date.now()), 0);
    return () => clearTimeout(id);
  }, []);

  const vis = (navn: string) =>
    feil[navn] ? (
      <p id={`${navn}-feil`} role="alert" className="text-sm text-aksent">
        {feil[navn]}
      </p>
    ) : null;

  /** Felles props for et felt som kan ha feil. */
  const feilprops = (navn: string) =>
    feil[navn]
      ? { "aria-invalid": true as const, "aria-describedby": `${navn}-feil` }
      : {};

  async function vedInnsending(e: React.FormEvent<HTMLFormElement>) {
    const skjema = e.currentTarget;

    /*
      LENKENE SJEKKES I NETTLESEREN FØRST, med nøyaktig samme funksjon som
      serveren bruker. Da får søkeren vite at Drive-lenka ikke er en
      Drive-lenke mens hun står i feltet, i stedet for etter at hun har
      trykket send.
    */
    const nye: Record<string, string> = {};
    for (const l of LENKEFELT) {
      const verdi = (skjema.elements.namedItem(l.navn) as HTMLInputElement)
        ?.value;
      if (!verdi?.trim()) continue;
      const svar = lesLenke(verdi, l.plattform);
      if (!svar.ok && svar.feil) nye[l.navn] = svar.feil;
    }

    const noenLenke = LENKEFELT.some((l) =>
      (skjema.elements.namedItem(l.navn) as HTMLInputElement)?.value?.trim(),
    );
    if (!noenLenke) {
      nye.portefolje =
        "Legg ved minst én lenke til arbeid. Det kan være portefølje, Instagram, YouTube, Vimeo eller en delt mappe.";
    }

    if (Object.keys(nye).length > 0) {
      e.preventDefault();
      settFeil(nye);
      fokuser(skjema, Object.keys(nye)[0]!);
      return;
    }

    /*
      HERFRA OVERTAR SKRIPTET INNSENDINGEN. Uten dette ville en
      serverfeilmelding kostet søkeren hele utfyllingen — og dette skjemaet
      er langt nok til at det er et reelt tap, ikke en teoretisk ulempe.
    */
    e.preventDefault();
    settFeil({});
    settSender(true);

    try {
      const svar = await fetch(skjema.action, {
        method: "POST",
        headers: { "x-soknad": "json" },
        body: new FormData(skjema),
      });

      if (svar.ok) {
        router.push("/jobb/sendt");
        return;
      }

      const kropp = (await svar.json().catch(() => null)) as {
        mangler?: Mangel[];
      } | null;

      const fra: Record<string, string> = {};
      for (const m of kropp?.mangler ?? []) fra[m.felt] = m.feil;
      if (Object.keys(fra).length === 0) {
        fra.navn =
          "Noe gikk galt. Prøv igjen, eller send en e-post til pal@reflektor.no.";
      }
      settFeil(fra);
      settSender(false);
      fokuser(skjema, Object.keys(fra)[0]!);
    } catch {
      /*
        NETTET SVIKTET. Da sendes skjemaet på den vanlige måten i stedet —
        samme innsending, uten skript. Bedre enn en feilmelding som ber
        søkeren gjøre alt om igjen.
      */
      skjema.submit();
    }
  }

  return (
    <form
      method="post"
      action="/api/soknad"
      onSubmit={vedInnsending}
      className="grid gap-10"
      data-hs-do-not-collect="true"
    >
      <input type="hidden" name="lastet" value={lastet} readOnly />

      {/* Honningkrukke. Skjult for mennesker, ikke for boter. */}
      <div className="absolute left-[-9999px]" aria-hidden="true">
        <label htmlFor="postadresse">Postadresse</label>
        <input
          id="postadresse"
          name="postadresse"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      {/* ── 1. KRAVENE ─────────────────────────────────────────────── */}
      <Bolk nummer={1} tittel="Kravene" hjelp="Fem raske spørsmål.">
        <Radiorad
          navn="norsk"
          sporsmal="Snakker og skriver du norsk flytende?"
          valg={JANEI}
          feil={vis("norsk")}
        />
        <Radiorad
          navn="engelsk"
          sporsmal="Kan du jobbe på engelsk når det trengs?"
          valg={JANEI}
          feil={vis("engelsk")}
        />
        <Radiorad
          navn="forerkort"
          sporsmal="Har du førerkort klasse B?"
          valg={JANEI}
          feil={vis("forerkort")}
        />
        <Radiorad
          navn="frilans"
          sporsmal="Hvor lenge har du jobbet som frilanser?"
          valg={ERFARING}
          feil={vis("frilans")}
        />
        <Radiorad
          navn="byra"
          sporsmal="Hvor lenge har du jobbet i et innholdsbyrå eller produksjonsselskap?"
          valg={ERFARING}
          feil={vis("byra")}
        />
      </Bolk>

      {/* ── 2. ARBEIDET ────────────────────────────────────────────── */}
      <Bolk
        nummer={2}
        tittel="Arbeidet ditt"
        hjelp="Legg ved minst én lenke. Dette er den viktigste delen av søknaden."
      >
        {LENKEFELT.map((l) => (
          <div key={l.navn} className="grid gap-2">
            {/*
              INGEN «(valgfritt)» I DENNE BOLKEN. Hvert enkelt felt ER
              valgfritt, men blokka er det ikke — minst én av de fem må
              fylles ut. Sto markøren på fire av fem, leste den femte som
              den påkrevde, og det er feil: en søker med bare en
              Instagram-konto skal ikke tro hun mangler noe.
            */}
            <label htmlFor={l.navn} className={merkelapp}>
              {l.etikett}
            </label>
            <input
              id={l.navn}
              name={l.navn}
              type="text"
              inputMode="url"
              autoComplete="off"
              spellCheck={false}
              maxLength={300}
              placeholder={
                l.navn === "portefolje" ? "dittnavn.no" : "https://…"
              }
              className={felt}
              {...feilprops(l.navn)}
            />
            {l.hjelp ? (
              <p className="text-sm text-blekk-dempet">{l.hjelp}</p>
            ) : null}
            {vis(l.navn)}
          </div>
        ))}
      </Bolk>

      {/* ── 3. HVA DU GJØR ─────────────────────────────────────────── */}
      <Bolk
        nummer={3}
        tittel="Hva du gjør"
        hjelp="Kryss av for det du gjør selv."
      >
        <Avkryssing navn="fagfelt" valg={FAGFELT} feil={vis("fagfelt")} />
        <fieldset className="grid gap-3">
          <legend className={`${merkelapp} mb-1`}>Programvare {valgfri}</legend>
          <div className="flex flex-wrap gap-x-6 gap-y-3">
            {PROGRAMVARE.map((v) => (
              <Boks key={v.verdi} navn="programvare" valg={v} />
            ))}
          </div>
        </fieldset>
      </Bolk>

      {/* ── 4. DEG ─────────────────────────────────────────────────── */}
      <Bolk nummer={4} tittel="Deg" hjelp="Så vi vet hvem vi skal svare.">
        {/*
          `items-start` SÅ FELTENE IKKE STREKKER SEG. Uten den blir
          Navn-feltet like høyt som nabocellen, som har en hjelpetekst
          under seg — og et inndatafelt på halvannen høyde ser ødelagt ut.
        */}
        <div className="grid items-start gap-5 sm:grid-cols-2">
          <Tekstfelt
            navn="navn"
            etikett="Navn"
            autoComplete="name"
            maks={SOKNADSGRENSER.navn}
            feil={vis("navn")}
            props={feilprops("navn")}
          />
          <Tekstfelt
            navn="bosted"
            etikett="Hvor bor du?"
            autoComplete="address-level2"
            maks={SOKNADSGRENSER.bosted}
            hjelp="By eller sted. De fleste produksjonsdagene er i Oslo-området."
            feil={vis("bosted")}
            props={feilprops("bosted")}
          />
          <Tekstfelt
            navn="epost"
            etikett="E-post"
            type="email"
            autoComplete="email"
            maks={SOKNADSGRENSER.epost}
            feil={vis("epost")}
            props={feilprops("epost")}
          />
          <Tekstfelt
            navn="telefon"
            etikett="Mobilnummer"
            type="tel"
            autoComplete="tel"
            maks={SOKNADSGRENSER.telefon}
            feil={vis("telefon")}
            props={feilprops("telefon")}
          />
        </div>

        <Radiorad
          navn="oppstart"
          sporsmal="Når kan du begynne?"
          valg={OPPSTART}
          feil={vis("oppstart")}
        />

        <Tekstfelt
          navn="lonn"
          etikett="Lønnsønske"
          maks={SOKNADSGRENSER.lonn}
          valgfritt
          hjelp="Årslønn eller et spenn. Vi bruker det bare til å se om vi er i nærheten av hverandre."
          feil={vis("lonn")}
          props={feilprops("lonn")}
        />

        <div className="grid gap-2">
          <label htmlFor="tekst" className={merkelapp}>
            Pek på én ting du har laget, og fortell hva som var din rolle
          </label>
          <textarea
            id="tekst"
            name="tekst"
            rows={6}
            maxLength={SOKNADSGRENSER.tekst}
            className={`${felt} resize-y`}
            placeholder="Hva skulle den løse, hva gjorde du selv, og hva ville du gjort annerledes i dag?"
            {...feilprops("tekst")}
          />
          <p className="text-sm text-blekk-dempet">
            Noen linjer holder. Legg lenker i feltene over, for de blir fjernet
            herfra.
          </p>
          {vis("tekst")}
        </div>
      </Bolk>

      <div className="grid gap-5">
        <p className="max-w-prose text-sm leading-relaxed text-blekk-dempet">
          {jobb.personvern}
        </p>
        <div>
          <Knapp type="submit" disabled={sender}>
            {sender ? "Sender …" : "Send søknad"}
          </Knapp>
        </div>
      </div>
    </form>
  );
}

/* ─────────────────────────── BYGGEKLOSSENE ─────────────────────────────── */

function Bolk({
  nummer,
  tittel,
  hjelp,
  children,
}: {
  nummer: number;
  tittel: string;
  hjelp: string;
  children: React.ReactNode;
}) {
  return (
    <section className="grid gap-6 border-t border-kant pt-8 first:border-0 first:pt-0">
      <div>
        <h3 className="text-xl">
          <span className="mr-3 text-blekk-svak tabular-nums">{nummer}</span>
          {tittel}
        </h3>
        <p className="mt-1 text-sm text-blekk-dempet">{hjelp}</p>
      </div>
      {children}
    </section>
  );
}

/**
 * Ett spørsmål med radioknapper på én rad.
 *
 * RADIOKNAPPER OG IKKE NEDTREKK. Et nedtrekk med to til fem valg koster tre
 * handlinger — åpne, se, velge — mot én. Valgene er dessuten svaret Pål
 * sorterer på, og da skal de være synlige uten å åpnes.
 */
function Radiorad({
  navn,
  sporsmal,
  valg,
  feil,
}: {
  navn: string;
  sporsmal: string;
  valg: readonly { verdi: string; etikett: string }[];
  feil: React.ReactNode;
}) {
  return (
    <fieldset className="grid gap-3">
      <legend className={merkelapp}>{sporsmal}</legend>
      <div className="flex flex-wrap gap-2">
        {valg.map((v) => (
          <label
            key={v.verdi}
            /*
              FOKUSRINGEN LIGGER PÅ ETIKETTEN, ikke på radioknappen.
              Knappen er `sr-only` — den er der for tastatur og
              skjermleser, men den er usynlig, og uten dette ville en
              tastaturbruker ikke sett hvor hun står. Det er WCAG 2.4.7
              Focus Visible, og det var brutt til dette ble lagt inn.
            */
            className="cursor-pointer rounded-interaktiv border border-kant px-4 py-2.5 text-[0.9375rem] transition-colors has-checked:border-aksent has-checked:bg-flate-dempet hover:border-blekk-svak has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-aksent"
          >
            <input
              type="radio"
              name={navn}
              value={v.verdi}
              required
              className="sr-only"
            />
            {v.etikett}
          </label>
        ))}
      </div>
      {feil}
    </fieldset>
  );
}

function Boks({
  navn,
  valg,
}: {
  navn: string;
  valg: { verdi: string; etikett: string };
}) {
  return (
    <label className="flex cursor-pointer items-center gap-2.5 text-[0.9375rem]">
      <input
        type="checkbox"
        name={navn}
        value={valg.verdi}
        className="size-4 accent-aksent"
      />
      {valg.etikett}
    </label>
  );
}

function Avkryssing({
  navn,
  valg,
  feil,
}: {
  navn: string;
  valg: readonly { verdi: string; etikett: string }[];
  feil: React.ReactNode;
}) {
  return (
    <fieldset className="grid gap-3">
      <legend className={merkelapp}>Det du gjør selv</legend>
      <div className="flex flex-wrap gap-x-6 gap-y-3">
        {valg.map((v) => (
          <Boks key={v.verdi} navn={navn} valg={v} />
        ))}
      </div>
      {feil}
    </fieldset>
  );
}

function Tekstfelt({
  navn,
  etikett,
  type = "text",
  autoComplete,
  maks,
  hjelp,
  valgfritt,
  feil,
  props,
}: {
  navn: string;
  etikett: string;
  type?: string;
  autoComplete?: string;
  maks: number;
  hjelp?: string;
  valgfritt?: boolean;
  feil: React.ReactNode;
  props: Record<string, unknown>;
}) {
  return (
    <div className="grid gap-2">
      <label htmlFor={navn} className={merkelapp}>
        {etikett} {valgfritt ? valgfri : null}
      </label>
      <input
        id={navn}
        name={navn}
        type={type}
        autoComplete={autoComplete}
        maxLength={maks}
        required={!valgfritt}
        className={felt}
        {...props}
      />
      {hjelp ? <p className="text-sm text-blekk-dempet">{hjelp}</p> : null}
      {feil}
    </div>
  );
}

/** Flytter fokus til det første feltet som mangler noe. */
function fokuser(skjema: HTMLFormElement, navn: string) {
  const element = skjema.elements.namedItem(navn);
  const mål =
    element instanceof RadioNodeList
      ? (element[0] as HTMLElement | undefined)
      : (element as HTMLElement | null);
  mål?.focus?.();
  mål?.scrollIntoView?.({ block: "center" });
}
