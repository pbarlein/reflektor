import type { MetadataRoute } from "next";
import { artikler, artikkelSlugs } from "@/content/artikler";
import { alleLandingssider } from "@/content/site";
import { kundecaser } from "@/content/caser";
import { basisUrl } from "@/lib/miljo";

/**
 * SLUGS SITEMAPET IKKE SKAL INNEHOLDE.
 *
 * `/sosiale-medier-byra` har `status: "live"` i site.ts, og fikk derfor
 * prioritet 0,9 — nest høyest på hele nettstedet. Ruten er 301-et til `/`
 * siden cutover 02.10.2026 (AGENTS.md, bestilt 15.09.2026). Et sitemap er listen over sider vi ber
 * Google indeksere, og dette er en side vi allerede har bestemt skal
 * forsvinne. Samme selvmotsigelse som de ni bloggslugene under.
 *
 * `status` sier at ADRESSEN lever — den er Final URL i Google Ads og skal
 * ikke røres. Den sier ingenting om at det finnes innhold der.
 */
const utelatt = new Set(["sosiale-medier-byra"]);

/**
 * SISTE ENDRINGSDATO PER SIDE. Lagt til 02.10.2026.
 *
 * HVORFOR LISTA ER HÅNDHOLDT. `lastmod` er bare verdt noe når den er sann.
 * Google ignorerer feltet for hele nettstedet hvis det ikke er konsekvent
 * riktig, og byggetidspunktet er ikke en endringsdato — det ville påstått
 * at hver side ble revidert ved hver deploy, også når vi bare rettet en
 * knappefarge.
 *
 * Her sto derfor ingenting, og 16 av 31 URL-er manglet `lastmod`. Det er
 * den motsatte ytterligheten: en side uten dato leses som «ukjent», ikke
 * som «uendret», og da velger Google selv når den skal se innom.
 *
 * LØSNINGEN ER ÉN KILDE SOM OPPDATERES FOR HÅND. Artiklene har sin egen
 * ekte dato og står utenfor denne lista. Resten står her, og regelen er
 * enkel: endrer du innholdet på en side, flytt datoen. Gjør du det ikke,
 * la den stå. Datoen under er den dagen siden sist fikk endret innhold —
 * ikke den dagen noen rørte en fil.
 */
/*
 * 08.10.2026: sju sider satt til 08.10. Videomarkeringen på dem ble rettet
 * samme dag (uploadDate, creator, description), og forsiden og
 * /videoproduksjon-i-oslo fikk i tillegg tidssone på Soulcake-filmens dato.
 * Markering er innhold for en søkemotor, og uten ny dato her melder
 * IndexNow ikke fra om endringen.
 *
 * 14.10.2026: de seks tjenestesidene fikk hovedsøkeordet inn i den første
 * H2-en, som til nå het «Det dere lurer på» på alle seks.
 * /eventfotograf-eventvideo fikk i tillegg «videograf» i tittel, meta og
 * ingress. /kjeder står urørt — den har sin egen seksjonsoverskrift og er
 * ikke en del av bestillingen.
 *
 * 09.11.2026: /faq. Svaret om bindingstid sa at vi ikke selger
 * enkeltoppdrag, mens resten av nettstedet sa at enkeltprosjekter starter
 * på 40 000 kr. Siden har nå et eget spørsmål om enkeltprosjekter, og
 * FAQPage-markeringen har tjue spørsmål i stedet for nitten. Uten ny dato
 * her ville IndexNow ikke meldt fra — og det er nettopp språkmodellene som
 * henter den markeringen.
 */
const SIST_ENDRET: Record<string, string> = {
  "/": "2027-01-02",
  "/innholdsproduksjon": "2027-01-02",
  "/reklamefilm": "2027-01-02",
  "/annonsevideo": "2027-01-02",
  "/videoproduksjon-i-oslo": "2027-01-02",
  "/employer-branding-video-oslo": "2026-10-14",
  "/eventfotograf-eventvideo": "2026-10-14",
  "/kjeder": "2027-01-02",
  "/reels-produksjon": "2027-01-02",
  "/kontaktoss": "2027-01-02",
  "/vart-arbeid": "2026-09-30",
  /*
    SOULCAKE-CASET FIKK JULEKALENDEREN 02.01.2027: en ny seksjon med egen
    film, egne tall og egen kilde. Casene deler ellers cutover-datoen, og
    den er fortsatt riktig for Egon — derfor en oppføring her og ikke en ny
    dato for alle.
  */
  "/vart-arbeid/soulcake": "2027-01-02",
  "/om-oss": "2027-01-02",
  "/faq": "2027-01-02",
  "/personvern": "2026-10-02",
  "/blogg": "2026-10-02",
  "/en": "2027-01-02",
  "/jobb": "2026-12-10",
};

/** Datoen cutover ble gjennomført. Brukes der ingenting annet er kjent. */
const CUTOVER = "2026-10-02";

/**
 * Henter datoen for en sti, og faller tilbake på cutover-datoen.
 *
 * Fallbacken er ikke en gjetning: alt på nettstedet ble gjennomgått og
 * publisert på nytt den dagen. Den er likevel ment som et sikkerhetsnett —
 * en ny side skal føres opp i lista over.
 */
function sistEndret(sti: string): string {
  return SIST_ENDRET[sti] ?? CUTOVER;
}

/** /takk er bevisst utelatt – kvitteringssiden skal ikke indekseres. */
export default function sitemap(): MetadataRoute.Sitemap {
  const url = (sti: string) => `${basisUrl()}${sti}`;

  return [
    /*
      FORSIDEN UTEN SKRÅSTREK. Rettet 29.09.2026.

      Her sto `url("/")`, altså «https://www.reflektor.no/». Canonical-taggen
      på samme side sier «https://www.reflektor.no» — uten. Forskjellen er
      ikke vår: Next normaliserer bort skråstreken i canonical etter
      `trailingSlash`-innstillingen, mens sitemapet skriver ut nøyaktig det
      det får.

      To strenger for nettstedets viktigste adresse er noe Google må tolke
      seg ut av. Her er det ett tegn å rette, og da retter vi det på siden
      som lar seg rette.
    */
    { url: basisUrl(), priority: 1, lastModified: sistEndret("/") },
    // Kommersielle landingssider prioriteres – de bærer leadsene.
    ...alleLandingssider
      .filter((side) => !utelatt.has(side.slug))
      .map((side) => ({
        url: url(`/${side.slug}`),
        priority: side.status === "live" ? 0.9 : 0.5,
        lastModified: sistEndret(`/${side.slug}`),
      })),
    /*
       /kjeder er en kommersiell side på linje med landingssidene, men den
       ligger ikke i `alleLandingssider` — den er ikke en gammel
       Squarespace-URL og har ingen annonsegruppe. Derfor står den her.
    */
    { url: url("/kjeder"), priority: 0.9, lastModified: sistEndret("/kjeder") },
    /* /reels-produksjon er ny 30.09.2026 og av samme type som /kjeder. */
    {
      url: url("/reels-produksjon"),
      priority: 0.9,
      lastModified: sistEndret("/reels-produksjon"),
    },
    /*
      /annonsevideo er ny 01.01.2027 og av samme type som de to over: en
      kommersiell tjenesteside uten gammel Squarespace-URL, og derfor
      utenfor `alleLandingssider`.
    */
    {
      url: url("/annonsevideo"),
      priority: 0.9,
      lastModified: sistEndret("/annonsevideo"),
    },
    {
      url: url("/kontaktoss"),
      priority: 0.8,
      lastModified: sistEndret("/kontaktoss"),
    },
    {
      url: url("/vart-arbeid"),
      priority: 0.7,
      lastModified: sistEndret("/vart-arbeid"),
    },
    /*
      KUNDECASENE HAR INGEN EGEN DATO I INNHOLDET, og skal ikke få en
      oppdiktet. De ble alle publisert på nytt ved cutover, og det er den
      datoen som er sann for dem.
    */
    ...kundecaser.map((c) => ({
      url: url(`/vart-arbeid/${c.slug}`),
      priority: 0.6,
      lastModified: sistEndret(`/vart-arbeid/${c.slug}`),
    })),
    { url: url("/om-oss"), priority: 0.6, lastModified: sistEndret("/om-oss") },
    { url: url("/faq"), priority: 0.6, lastModified: sistEndret("/faq") },
    /*
      /jobb INN I SITEMAPET 30.11.2026. Den var `noindex` og utelatt fram
      til da. Reflektor ansetter rundt to innholdsprodusenter i året med
      skjemaet åpent hele tiden, og en side bare bunnteksten lenker til
      finner ingen som leter.

      LAV PRIORITET MED VILJE. Den skal finnes, men den skal ikke
      konkurrere med tjenestesidene om kryping. `/jobb/sendt` står ikke
      her: en kvittering skal ingen lande på fra søk.
    */
    { url: url("/jobb"), priority: 0.4, lastModified: sistEndret("/jobb") },
    /*
      /personvern lå utenfor sitemapet fordi siden var `noindex` — en
      innstilling som var arvet fra stubben og aldri vurdert. Sperren er
      fjernet 29.09.2026, og da hører adressen hjemme her. Lav prioritet:
      den skal finnes og kunne siteres, ikke konkurrere med salgssidene.
    */
    {
      url: url("/personvern"),
      priority: 0.3,
      lastModified: sistEndret("/personvern"),
    },
    /*
      /en er én engelsk oppsummering, ikke en engelsk utgave av nettstedet.
      Lav prioritet av samme grunn som /personvern: den skal finnes og kunne
      indekseres, ikke konkurrere med salgssidene. hreflang på forsiden og
      på /en forteller Google hvordan de to henger sammen.
    */
    { url: url("/en"), priority: 0.4, lastModified: sistEndret("/en") },
    // Bloggen beholdes for lenkeverdien, men prioriteres lavt.
    { url: url("/blogg"), priority: 0.4, lastModified: sistEndret("/blogg") },
    /*
      ARTIKLENE, IKKE ALLE SLUGENE. Sitemapet mappet over `bloggSlugs`, som
      også lister ni slugs uten innhold — tre aliaser og seks døde, alle 301
      fra 21.09.2026. Et sitemap som annonserer URL-er som omdirigerer er en
      selvmotsigelse: det er en liste over sider vi ber Google indeksere, og
      de ni er sider vi ber Google glemme. `artikler` er de som finnes, og
      tallet skal ikke stå skrevet her — det endres når det skrives en ny.

      LASTMODIFIED STÅR NÅ PÅ ALLE URL-ENE. Endret 02.10.2026 — her sto at
      det «står bare her», fordi de øvrige sidene ikke hadde noen ekte dato.
      Begrunnelsen var riktig om byggetidspunktet og er beholdt i
      SIST_ENDRET øverst; konklusjonen var feil. En URL uten `lastmod`
      leses som «ukjent», ikke som «uendret», og 16 av 31 URL-er sto slik.

      Artiklene bruker sin egen `oppdatert`, og `publisert` når de ikke er
      rørt. Det er samme verdi som `dateModified` i markeringen, og de to
      skal aldri si forskjellige ting om samme side.
    */
    ...artikkelSlugs.map((slug) => ({
      url: url(`/blogg/${slug}`),
      priority: 0.3,
      lastModified:
        artikler.find((a) => a.slug === slug)!.oppdatert ??
        artikler.find((a) => a.slug === slug)!.publisert,
    })),
  ];
}
