/**
 * Kundelogoer til logoraden over arbeidsseksjonen.
 *
 * UTVALGET ER PÅLS, 16.09.2026. Elleve navn, gitt i chat. To logoer som
 * ligger på dagens reflektor.no er UTELATT med vilje: ASKO og Orkla Foods
 * Norge. De sto ikke på lista, og Pål har tidligere sagt uttrykkelig at vi
 * ikke skal antyde at vi har abonnement med Orkla. Ikke legg dem inn igjen
 * uten at han ber om det.
 *
 * RADEN SIER INGENTING OM ABONNEMENT. Den har ingen overskrift og ingen
 * påstand — bare logoer. Det er med vilje: AGENTS.md sier at
 * produksjonskunder aldri navngis som SoMe-abonnenter, og en rad med
 * merkelapp «våre abonnenter» ville gjort nettopp det. Dagens side gjør det
 * samme: logostripen der står uten tekst.
 *
 * KILDER. Fem er hentet fra dagens reflektor.no (Squarespace-CDN), seks fra
 * kundemappene i Dropbox under /Reflektor/Assets/<kunde>/. Alle seks fra
 * Dropbox er innholdshash-verifisert mot Dropbox' egne blokk-hasher etter
 * nedlasting. Se docs/media.md for filsti per logo.
 *
 * STØRRELSENE ER REGNET UT, IKKE SATT PÅ ØYEMÅL. Logoer har vilt ulike
 * proporsjoner — Anton Sport er 9,6:1, The Well er 1,3:1. Skalerer man dem
 * til samme HØYDE, blir Anton Sport en plakat og The Well et frimerke.
 * Skalerer man til samme BREDDE, skjer det motsatte.
 *
 * Derfor er hver logo skalert til samme BLEKKAREAL: antall ugjennomsiktige
 * piksler er normalisert til 40 x 40 visningspiksler, med tak på 42 px høyde
 * og gulv på 16 px. Det er den nærmeste tilnærmingen til «like tung i
 * blikket» som lar seg regne ut. Tre logoer treffer taket (The Well, Egon,
 * Soulcake) — alle tre er nesten kvadratiske merker.
 *
 * Bredde og høyde står her fordi de må inn i <Image> for å unngå layout
 * shift. Endrer du en logofil, må tallene regnes om.
 */
export type Kundelogo = {
  id: string;
  navn: string;
  bredde: number;
  hoyde: number;
};

/**
 * Rekkefølgen er ikke alfabetisk og ikke tilfeldig. De mest gjenkjennelige
 * navnene ligger først, fordi raden starter synlig og drifter mot venstre —
 * det som står først er det som rekker å bli lest.
 */
export const kundelogoer: Kundelogo[] = [
  { id: "anton-sport", navn: "Anton Sport", bredde: 211, hoyde: 22 },
  { id: "the-well", navn: "The Well", bredde: 54, hoyde: 42 },
  { id: "egon", navn: "Egon", bredde: 75, hoyde: 42 },
  { id: "peppes", navn: "Peppes Pizza", bredde: 144, hoyde: 38 },
  { id: "baker-brun", navn: "Baker Brun", bredde: 169, hoyde: 41 },
  { id: "idun-industri", navn: "Idun Industri", bredde: 53, hoyde: 35 },
  { id: "selvaag", navn: "Selvaag", bredde: 128, hoyde: 27 },
  { id: "retail24", navn: "Retail24", bredde: 142, hoyde: 24 },
  { id: "centropa", navn: "Centropa", bredde: 158, hoyde: 23 },
  { id: "happis", navn: "Happis", bredde: 92, hoyde: 36 },
  { id: "soul-cake", navn: "Soulcake", bredde: 72, hoyde: 42 },
];

/**
 * ───────────────── FEM NYE KUNDER, KUN PÅ /jobb (10.12.2026) ─────────────
 *
 * Pål, ordrett: «Vi har landet Hybel, TrenogMat, Vitusapotek, Funky og
 * Manpower, som du kan bruke på logoveggen på denne siden.»
 *
 * «DENNE SIDEN» ER /jobb, og det er grunnen til at de står i en egen liste
 * og ikke i `kundelogoer` over. Den lista mates til logoraden på forsiden
 * og på /om-oss, og å utvide den ville satt de fem to steder Pål ikke har
 * bedt om. Skal de dit også, flyttes de opp — det er én linje.
 *
 * NAVNENE ER GODKJENT EKSPLISITT, slik regelen i reels.ts krever. Det er
 * hele grunnen til at de kan stå her: et kundenavn gjettes ikke.
 *
 * «Trenogmat» OG IKKE «TrenogMat». Pål skrev det siste; merkevaren skriver
 * seg selv som det første, i tittelen og i og:site_name på trenogmat.no.
 * Vi følger merkevaren.
 *
 * LOGOENE ER HENTET FRA KUNDENES EGNE NETTSTEDER 10.12.2026:
 * hybel.no (SVG, svart wordmark), trenogmat.no (PNG), vitusapotek.no
 * (SVG), manpower.no (SVG, lys-bakgrunn-varianten) og ffy.no — Funky
 * Frozen, bekreftet mot kundekortet i HubSpot, siden «Funky» alene
 * treffer flere selskaper. Funky-fila lå som skjermbilde på hvit
 * bakgrunn; hvitt er nøklet ut, ellers ville logoen stått i en hvit
 * boks på den beige flaten.
 *
 * STØRRELSENE ER REGNET UT ETTER SAMME REGEL som de elleve over: blekk-
 * arealet er normalisert til 40 x 40 visningspiksler, med tak på 42 px
 * høyde. Regelen ble først etterprøvd mot fem av de eksisterende logoene
 * og gjenga de lagrede tallene med ±2 px. Tre av de nye treffer taket —
 * alle tre er nesten kvadratiske merker, som The Well, Egon og Soulcake.
 */
export const nyeKundelogoer: Kundelogo[] = [
  { id: "hybel", navn: "Hybel", bredde: 114, hoyde: 42 },
  { id: "trenogmat", navn: "Trenogmat", bredde: 44, hoyde: 42 },
  { id: "vitusapotek", navn: "Vitusapotek", bredde: 168, hoyde: 29 },
  { id: "funky", navn: "Funky", bredde: 107, hoyde: 42 },
  { id: "manpower", navn: "Manpower", bredde: 185, hoyde: 35 },
];

/**
 * Logoene veggen på /jobb viser: de elleve, så de fem nye.
 *
 * REKKEFØLGEN STYRER FORDELINGEN. Luke k i veggen eier logoene der
 * indeks % 4 === k, så en logo som flyttes i denne lista, bytter luke.
 * De mest gjenkjennelige navnene ligger først i `kundelogoer`, og med
 * seksten logoer får hver luke fire — jevnt fordelt uten at noe må
 * stokkes.
 */
export const jobblogoer: Kundelogo[] = [...kundelogoer, ...nyeKundelogoer];

