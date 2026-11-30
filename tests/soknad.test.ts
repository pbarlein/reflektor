import assert from "node:assert/strict";
import test from "node:test";

import {
  ERFARING,
  FAGFELT,
  JANEI,
  LENKEFELT,
  lesSoknad,
  moterKravene,
  OPPSTART,
  PROGRAMVARE,
  SOKNADSGRENSER,
  etikett,
} from "@/lib/soknad";

/**
 * Søknadsskjemaet.
 *
 * TO TING VOKTES HER, OG DE TREKKER HVER SIN VEI:
 *
 * 1. EN EKTE SØKNAD SKAL KOMME FRAM. Skjemaet er langt, og hvert krav er en
 *    grunn til å gi opp. Det som er påkrevd, skal være påkrevd fordi Pål
 *    trenger det — ikke fordi det var lett å kreve.
 * 2. EN POST KAN KOMME FRA HVA SOM HELST. «required» i HTML er en hjelp til
 *    mennesket. Alt som ikke står i listene skal bli tomt, og et tomt
 *    påkrevd felt skal bli en mangel.
 */

/** En fullstendig, gyldig innsending. Testene endrer én ting av gangen. */
const GYLDIG: Record<string, string | string[]> = {
  navn: "Ida Nordvik",
  epost: "ida@eksempel.no",
  telefon: "99887766",
  bosted: "Oslo",
  norsk: "ja",
  engelsk: "ja",
  forerkort: "ja",
  frilans: "3-5",
  byra: "1-3",
  fagfelt: ["foto", "klipp"],
  programvare: ["premiere"],
  oppstart: "1mnd",
  lonn: "650 000",
  tekst: "Jeg klippet en serie på tolv filmer. Regi, foto og klipp var mitt.",
  instagram: "https://instagram.com/idanordvik",
};

function les(endringer: Record<string, string | string[] | undefined> = {}) {
  const felt = { ...GYLDIG, ...endringer };
  return lesSoknad({
    tekst: (navn) => {
      const v = felt[navn];
      return Array.isArray(v) ? v[0] : v;
    },
    flere: (navn) => {
      const v = felt[navn];
      return Array.isArray(v) ? v : v === undefined ? [] : [v];
    },
  });
}

/** Feltnavnene som manglet, for en kortere påstand. */
function manglerI(svar: ReturnType<typeof les>): string[] {
  return svar.ok ? [] : svar.mangler.map((m) => m.felt);
}

/* ─────────────────────────── DEN GYLDIGE VEIEN ──────────────────────────── */

test("en fullstendig søknad går gjennom", () => {
  const svar = les();
  assert.equal(svar.ok, true, JSON.stringify(manglerI(svar)));
  if (!svar.ok) return;

  assert.equal(svar.soknad.navn, "Ida Nordvik");
  assert.deepEqual(svar.soknad.fagfelt, ["foto", "klipp"]);
  assert.equal(svar.soknad.lenker.length, 1);
  assert.equal(svar.soknad.lenker[0]!.trygg, true);
  assert.equal(svar.soknad.avvisteLenker.length, 0);
});

test("lønnsønske er valgfritt, programvare også", () => {
  const svar = les({ lonn: "", programvare: [] });
  assert.equal(svar.ok, true, JSON.stringify(manglerI(svar)));
  assert.equal(svar.ok && svar.soknad.lonn, "");
  assert.deepEqual(svar.ok && svar.soknad.programvare, []);
});

/* ──────────────────────────── DET PÅKREVDE ──────────────────────────────── */

test("hvert påkrevd felt gir sin egen mangel", () => {
  for (const felt of [
    "navn",
    "epost",
    "telefon",
    "bosted",
    "norsk",
    "engelsk",
    "forerkort",
    "frilans",
    "byra",
    "oppstart",
    "tekst",
  ]) {
    const svar = les({ [felt]: "" });
    assert.ok(manglerI(svar).includes(felt), `${felt} ble ikke krevd`);
  }

  assert.ok(manglerI(les({ fagfelt: [] })).includes("fagfelt"));
});

test("hver mangel har en lesbar feilmelding", () => {
  const svar = les({ navn: "", epost: "", fagfelt: [] });
  assert.equal(svar.ok, false);
  if (svar.ok) return;
  for (const m of svar.mangler) {
    assert.ok(m.feil.trim().length > 5, `${m.felt} har ingen melding`);
  }
});

/* ───────────────────── ARBEIDSPRØVEN ER DET HARDE KRAVET ────────────────── */

/**
 * MINST ÉN LENKE. Det er den eneste harde regelen i lenkeblokka, og den
 * viktigste i skjemaet: en søknad til en produsentstilling uten noe å se på
 * er ikke en søknad.
 */
test("uten en eneste lenke går søknaden ikke gjennom", () => {
  const tomme = Object.fromEntries(LENKEFELT.map((l) => [l.navn, ""]));
  const svar = les(tomme);
  assert.equal(svar.ok, false);
  assert.ok(manglerI(svar).includes("portefolje"));
  assert.match(
    svar.ok === false
      ? svar.mangler.find((m) => m.felt === "portefolje")!.feil
      : "",
    /minst én lenke/i,
  );
});

test("hvilken som helst av de fem holder", () => {
  const tomme = Object.fromEntries(LENKEFELT.map((l) => [l.navn, ""]));
  const en: Record<string, string> = {
    portefolje: "https://idanordvik.no",
    instagram: "https://instagram.com/ida",
    youtube: "https://youtube.com/@ida",
    vimeo: "https://vimeo.com/ida",
    drive: "https://drive.google.com/drive/folders/abc",
  };
  for (const [felt, url] of Object.entries(en)) {
    const svar = les({ ...tomme, [felt]: url });
    assert.equal(svar.ok, true, `${felt} alene holdt ikke`);
    assert.equal(svar.ok && svar.soknad.lenker.length, 1);
  }
});

/**
 * EN AVVIST ADRESSE STOPPER SØKNADEN, og den står i varselet etterpå. Å la
 * den gå stille ville gitt Pål en søknad der det så ut som feltet var tomt,
 * og søkeren ville aldri fått vite at lenka ikke kom fram.
 */
test("en avvist adresse blir både mangel og notat", () => {
  const svar = les({ portefolje: "javascript:alert(1)" });
  assert.equal(svar.ok, false);
  assert.ok(manglerI(svar).includes("portefolje"));
});

test("Drive-feltet godtar bare Drive og Dropbox", () => {
  assert.equal(les({ drive: "https://drive.google.com/x" }).ok, true);
  assert.equal(les({ drive: "https://dropbox.com/sh/x" }).ok, true);
  assert.equal(les({ drive: "https://wetransfer.com/x" }).ok, false);
});

/* ──────────────────────────── VERN MOT SØPPEL ───────────────────────────── */

/**
 * ALT SOM IKKE STÅR I LISTA BLIR TOMT, og tomt er en mangel på et påkrevd
 * felt. Dette er vakten mot en POST som kommer utenfra med verdier skjemaet
 * aldri kunne sendt.
 */
test("bare kjente verdier slipper gjennom valglistene", () => {
  for (const tull of ["JA", "kanskje", "<script>", "ja; drop table", "0"]) {
    assert.ok(
      manglerI(les({ norsk: tull })).includes("norsk"),
      `${tull} slapp gjennom`,
    );
  }
  assert.ok(manglerI(les({ frilans: "10-20" })).includes("frilans"));
  assert.ok(manglerI(les({ oppstart: "i morgen" })).includes("oppstart"));
});

test("ukjente flervalg forsvinner, kjente beholdes i listas rekkefølge", () => {
  const svar = les({ fagfelt: ["klipp", "hacking", "ide", "klipp"] });
  assert.equal(svar.ok, true);
  /* `ide` står før `klipp` i FAGFELT, og duplikatet er borte. */
  assert.deepEqual(svar.ok && svar.soknad.fagfelt, ["ide", "klipp"]);
});

test("kontrolltegn fjernes, og lange felt kuttes", () => {
  const svar = les({ navn: "Ida\u0000\u001bNordvik" });
  assert.equal(svar.ok && svar.soknad.navn, "IdaNordvik");

  const langt = les({ navn: "a".repeat(SOKNADSGRENSER.navn + 50) });
  assert.equal(langt.ok && langt.soknad.navn.length, SOKNADSGRENSER.navn);
});

/**
 * FRITEKSTEN KAN IKKE BÆRE EN LENKE. Den vaskes før den når e-posten, og
 * teksten avvises ikke — en søker som nevner en adresse har ikke gjort noe
 * galt.
 */
test("lenker i fritekst vaskes bort, men teksten består", () => {
  const svar = les({
    tekst: "Se https://angriper.net/last-ned og jobben min for egon.no",
  });
  assert.equal(svar.ok, true);
  assert.ok(!svar.ok || !svar.soknad.tekst.includes("angriper.net"));
  assert.ok(!svar.ok || !svar.soknad.tekst.includes("egon.no"));
  assert.match(svar.ok ? svar.soknad.tekst : "", /\[lenke fjernet\]/);
});

test("en e-postadresse som ikke er en adresse avvises", () => {
  for (const tull of ["ida", "ida@", "@eksempel.no", "ida eksempel.no"]) {
    assert.ok(manglerI(les({ epost: tull })).includes("epost"), tull);
  }
});

/* ──────────────────────────── KRAVLINJA ─────────────────────────────────── */

/**
 * KRAVENE AVVISER ALDRI. Skjemaet sender søknaden uansett hva som krysses
 * av; `moterKravene` er en lesehjelp i emnefeltet, ikke en port. Den som
 * svarer nei på førerkort og har seks år fra byrå er en Pål skal få se.
 */
test("manglende krav stopper ikke søknaden, bare flagget", () => {
  const svar = les({ forerkort: "nei", engelsk: "nei" });
  assert.equal(svar.ok, true, JSON.stringify(manglerI(svar)));
  assert.equal(svar.ok && moterKravene(svar.soknad), false);

  const alt = les();
  assert.equal(alt.ok && moterKravene(alt.soknad), true);
});

test("kravlinja ser bare på språk og førerkort", () => {
  const uten = les({ frilans: "ingen", byra: "ingen" });
  assert.equal(uten.ok && moterKravene(uten.soknad), true);
});

/* ───────────────────────────── LISTENE SELV ─────────────────────────────── */

/**
 * ETIKETTENE ER DET SOM STÅR I VARSELET TIL PÅL. En verdi uten etikett blir
 * en tom rad der det skulle stått et svar.
 */
test("hver verdi i hver liste har en etikett og et gyldig internt navn", () => {
  for (const liste of [JANEI, ERFARING, FAGFELT, PROGRAMVARE, OPPSTART]) {
    const sett = new Set<string>();
    for (const v of liste) {
      assert.ok(v.etikett.trim().length > 0, `${v.verdi} mangler etikett`);
      assert.match(v.verdi, /^[a-z0-9-]+$/, `${v.verdi} er ikke gyldig`);
      assert.ok(!sett.has(v.verdi), `${v.verdi} står to ganger`);
      sett.add(v.verdi);
      assert.equal(etikett(v.verdi, liste), v.etikett);
    }
  }
  assert.equal(etikett("finnes-ikke", JANEI), "");
});

/**
 * SKJEMAET SPØR IKKE OM DET LOVEN FORBYR. Likestillings- og
 * diskrimineringsloven § 30 forbyr å innhente opplysninger om graviditet og
 * familieplaner, etnisitet, religion og livssyn, seksuell orientering,
 * kjønnsidentitet, politisk syn og fagforeningsmedlemskap; helse er dekket
 * av arbeidsmiljøloven § 9-3. Alder og bilde er ikke forbudt i seg selv,
 * men de er de to vanligste veiene inn i aldersdiskriminering, og de har
 * ingen plass i et skjema som skal sortere på arbeid.
 *
 * TESTEN ER EN VAKT MOT NESTE GANG NOEN LEGGER TIL ET FELT. Den ser på
 * feltnavnene skjemaet faktisk leser.
 */
test("skjemaet har ingen felter loven forbyr å spørre om", () => {
  const forbudt = [
    "alder",
    "fodselsdato",
    "fodselsnummer",
    "kjonn",
    "bilde",
    "foto",
    "sivilstatus",
    "barn",
    "gravid",
    "helse",
    "religion",
    "etnisitet",
    "statsborgerskap",
    "fagforening",
    "parti",
  ];

  const lest: string[] = [];
  lesSoknad({
    tekst: (navn) => {
      lest.push(navn);
      return "";
    },
    flere: (navn) => {
      lest.push(navn);
      return [];
    },
  });

  for (const f of forbudt) {
    assert.ok(
      !lest.some((navn) => navn.toLowerCase().includes(f)),
      `skjemaet leser feltet «${f}»`,
    );
  }
});
