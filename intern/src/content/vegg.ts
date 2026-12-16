import type { Medie } from "./rubrikktype.ts";

/**
 * Arbeidsveggen på forsiden.
 *
 * ── HVA DEN GJØR HER, PÅ EN INTERNSIDE ────────────────────────────────────
 *
 * Den er ikke en portefølje. Porteføljen er salgssidens jobb, og den er
 * gjort der.
 *
 * Her gjør den én ting: den viser hvor stor spennvidde jobben har. En ny
 * produsent som ser fabrikkgang, restaurant, spa, butikk, båt, scene og
 * arrangement etter hverandre, skjønner på fem sekunder at det ikke finnes
 * ett oppsett som dekker alt — og at det er derfor fasene og oppslagene
 * finnes. Det er en innsikt det ellers tar en setning å forklare og flere
 * uker å tro på.
 *
 * ── INGEN NAVN, OG DET ER EN REGEL, IKKE EN FORGLEMMELSE ──────────────────
 *
 * Hovedprosjektets `src/content/reels.ts` sier det rett ut: «`kunde: null`
 * betyr IKKE godkjent for navngiving. Pål godkjenner hvert navn
 * eksplisitt.» Og `src/content/arbeid.ts` begrunner sin egen vegg slik:
 * «INGEN BILDETEKSTER. Flere motiver kan jeg ikke knytte til en godkjent
 * kunde uten å gjette.»
 *
 * Derfor står ingen navn her heller. AGENTS.md legger til en grunn til:
 * produksjonskunder navngis aldri som SoMe-abonnenter, og en vegg med
 * navn på en internside om abonnementsarbeid ville gjort nøyaktig det.
 *
 * ── ALT-TEKSTENE ER HENTET, IKKE DIKTET ───────────────────────────────────
 *
 * De kommer fra `veggrader` i hovedprosjektets `src/content/arbeid.ts`,
 * der de allerede er skrevet og godkjent. Hvert motiv ble likevel sett på
 * i full størrelse her før det ble tatt med, slik at teksten stemmer med
 * bildet og ikke bare med filnavnet.
 *
 * ── FORMATET STÅR PÅ HVER CELLE ───────────────────────────────────────────
 *
 * Raden har én fast høyde, og bredden følger av formatet. Da flukter
 * veggen på topp og bunn uansett hva som ligger i den, og et stående klipp
 * blir smalt i stedet for å bli beskåret til liggende. Samme prinsipp som
 * hovedprosjektets vegg, bare med én rad i stedet for to: internsiden
 * trenger ikke bevise noe, den trenger å vise bredden én gang.
 */
export type Veggcelle = Medie & {
  /** Bredden følger av dette, siden høyden er låst til raden. */
  format: "9/16" | "3/4" | "4/5" | "1/1" | "16/9";
};

export const VEGGEN: readonly Veggcelle[] = [
  {
    type: "bilde",
    fil: "arbeid/fabrikk-vegg",
    alt: "Ansatte i arbeidstøy i et produksjonslokale",
    format: "1/1",
  },
  {
    type: "video",
    fil: "arbeid/spa",
    alt: "Vertikalt klipp fra gongbad i en spaavdeling",
    format: "9/16",
  },
  {
    type: "bilde",
    fil: "arbeid/peppes2-vegg",
    alt: "Gjest ved et bord med pizza",
    format: "4/5",
  },
  {
    type: "video",
    fil: "arbeid/servering",
    alt: "Liggende klipp fra et måltid",
    format: "16/9",
  },
  {
    // dag4-vegg lå her. Den er flyttet til fasen «Publisering», og samme
    // bilde to steder på forsiden ville lest som at vi er tomme for
    // materiale. portrett-vegg sto ubrukt og dekker samme formatbehov.
    type: "bilde",
    fil: "arbeid/portrett-vegg",
    alt: "Portrett utendørs mot blå himmel",
    format: "3/4",
  },
  {
    type: "video",
    fil: "arbeid/kakao",
    alt: "Vertikalt klipp av kakaodrikk som helles",
    format: "9/16",
  },
  {
    type: "bilde",
    fil: "arbeid/aktivering-vegg",
    alt: "Utendørs aktivering med stand og publikum",
    format: "1/1",
  },
  {
    type: "bilde",
    fil: "arbeid/mat2-vegg",
    alt: "Person om bord i en båt",
    format: "3/4",
  },
  {
    type: "video",
    fil: "arbeid/bekkestua",
    alt: "Vertikalt klipp fra et treningslokale",
    format: "9/16",
  },
  {
    type: "bilde",
    fil: "arbeid/scene-vegg",
    alt: "Foredragsholder foran en skjerm",
    format: "3/4",
  },
  {
    type: "bilde",
    fil: "arbeid/industri-vegg",
    alt: "Nærbilde av slitt arbeidsutstyr",
    format: "1/1",
  },
  {
    type: "video",
    fil: "arbeid/matcha",
    alt: "Vertikalt klipp av matcha som vispes",
    format: "9/16",
  },
];
