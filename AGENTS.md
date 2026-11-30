<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Reflektor

Ny nettside for reflektor.no. Next.js (App Router) på Vercel, norsk språk.

**Les `docs/kontekst.md` før du gjør endringer.** Prosjektkontekst hører hjemme
der – ikke i en chat, som ingen ny sesjon kan arve.

## Eneste KPI: skjemaleads

Leads måles i GA4 (`takk_page_view` på `/takk`) og Google Ads. Ikke i Ahrefs.
Trafikk, rangeringer og synlighet er ikke mål i seg selv. Vurder enhver endring
mot om den gir flere utfylte skjemaer.

## Fire ting som er lett å ødelegge

1. **Live URL-er flyttes ikke.** Redirects skal kun rette opp faktiske 404-er.
   `/sosiale-medier-byra`, `/innholdsproduksjon`, `/reklamefilm` og
   `/kontaktoss` er live sider det annonseres mot. Første utkast redirigerte to
   av dem bort og ville sendt betalt trafikk i grøfta. Sjekk at en URL faktisk
   er død før du legger inn en redirect.

   **Unntak, bestilt 15.09.2026:** `/sosiale-medier-byra` skal 301-es til `/`
   — men først på cutover, og først etter at Google Ads har byttet endelig
   URL. **Utført 02.10.2026** (cutover). Se `docs/cutover.md`, som også forklarer hvorfor unntaket
   ikke opphever regelen for de tre andre.
2. **`/takk` er hellig.** URL-en og GA4-hendelsen bærer 107+ historiske
   konverteringer. Endrer du dem, mister Reflektor målingen av sin eneste KPI.
3. **Bloggslugs i `src/content/site.ts` må ikke endres.** Regelen står, men
   **begrunnelsen var feil og er rettet 02.10.2026.** Her sto at bloggen
   beholdes for lenkeverdien, «~481 refererende domener». Målt i Ahrefs:
   hele `/blogg`-stien har **3** levende refererende domener. De 589 domenet
   faktisk har, peker nesten alle på forsiden. Tallet 481 var domenets, ikke
   bloggens — nøyaktig den sammenblandingen punktet om `next.config.ts`
   lenger nede advarer mot, gjort en tredje gang.

   **Grunnen til å beholde URL-ene er søkesynlighet, ikke lenker.** Artiklene
   rangerer på ord folk søker på, og aliaset `/blogg/hvordan-markedsfore-bedrift`
   har alene 41 279 visninger. Det er reelt, og det er nok. Innholdet er
   fortsatt ordbok- og skoleoppgavestoff som ikke konverterer: det skal ikke
   styre arkitekturen, og det skal ikke lages mer av den typen.
4. ~~**Bloggtekstene er ikke migrert fra Squarespace.** Siden kan ikke lanseres
   før de er det.~~ **Utført.** De ni artiklene ble migrert ordrett 21.09.2026,
   og bloggen har i tillegg fem artikler skrevet for den nye siden. Punktet
   står igjen som historikk — det er ikke lenger en stopper for lansering.

## Ahrefs-data må leses med forbehold

Tallene er estimater og etterslepende, og alt som er bygget i 2026 har
lite historikk. **Search Console ER koblet til Ahrefs-prosjektet** (rettet
08.10.2026; her sto det at det ikke var det, og det ga feil grunnlag for
råd). Ekte visninger, klikk og plasseringer hentes derfra, ikke fra Ahrefs'
estimater. Fravær av data er ikke bevis på fravær av
verdi. Bruk Ahrefs til å finne URL-er med lenker som må redirigeres – ikke til
å avgjøre hva siden skal handle om.

## Påbegynt arbeid fullføres (bestilt av Pål 27.09.2026)

Kommer det nye oppgaver mens noe pågår, skal **ikke** det pågående krympes for
å rekke begge. Alt gjøres 100 %, uavhengig av hva som ligger i to-do-lista.

Rekker du ikke alt: si det rett ut og oppgi hva som gjenstår. Ikke lever en
redusert versjon og kall den ferdig.

## Tekst på siden skal tenke Reflektor først (bestilt av Pål 30.09.2026)

Alt som publiseres skal være nyttig og sant — men det skal **ikke være
direkte negativt for oss**. Sjekk hver påstand mot hvordan Reflektor
faktisk jobber og hva vi faktisk leverer, før den skrives.

To feil ble fanget i eventprisguiden 30.09.2026, begge skrevet av meg:

- **«Én person kan ikke gjøre begge deler godt samtidig.»** Pål sender
  veldig ofte én produsent som dekker både foto og film, og de får det til.
  Setningen gjorde vårt vanligste oppsett til en svakhet.
- **«Kveldsarbeid er den vanligste grunnen til at prisen stiger.»** Vi kan
  ta 50 000 kr for et arrangement uten kveldsarbeid. Bastante påstander om
  hva som «vanligvis» driver prisen er dessuten tall vi ikke har.

Regelen i praksis:

- **Beskriv aldri Reflektors måte å jobbe på som et kompromiss.** Færre
  folk på stedet er en pris­forskjell, ikke en kvalitetsforskjell.
- **Ingen bastante «den vanligste»-påstander om egen prising** uten tall å
  vise til.
- Forbehold som Pål selv har formulert står — «8–10 er et produksjonsmål og
  ikke en garanti» er hans egen setning og skal ikke mykes opp eller
  fjernes.
- Dette gjelder også copy som kommer ferdig fra Claude Chat. Chat kjenner
  ikke arbeidsmåten vår. Finner du en slik påstand i levert copy: rett den,
  og si fra hva som ble endret.

## Slik skal svar skrives (bestilt av Pål 27.09.2026)

Pål er ikke teknisk og bruker for lang tid på å lese. **Kort, konkret, og kun
det som betyr noe.**

- Svar på det han spurte om. Ikke rapporter alt som ble gjort underveis.
- Én anbefaling, ikke en gjennomgang av alternativene.
- Ingen kodeord, filnavn eller tabeller med mindre han ber om det.
- Trenger han en avgjørelse: still spørsmålet på én linje.
- Det lange hører hjemme i `docs/` og i commit-meldingen, ikke i chatten.

## Praktisk

- Alt tekstinnhold bor i `src/content/site.ts`, ikke i komponentene. Felt merket
  UAVKLART er plassholdere som ikke er godkjent av kunden.
- Redirect-kartet ligger i `next.config.ts`.
- Nettverksnivået er **Custom** (satt 15.09.2026). reflektor.no, Dropbox-
  innhold, vercel.app og researchkildene er åpne. Det betyr at dagens side kan
  leses direkte, og at media kan hentes fra Dropbox — se `docs/media.md`.
  Nivået leses ved sesjonsstart; endres det tilbake til Trusted, faller begge
  deler bort igjen.

## Hver push går rett på lufta

**Denne branchen ER produksjon.** Prosjektets produksjonsbranch i Vercel er
`claude/reflektor-new-website-10fmt0`, det finnes ingen `main` på remoten, og
reflektor.no peker hit. Hver push bygger et deploy med `target: production`
og er live på minuttet.

**Pål reviderer ikke før det går live** (bestilt 30.11.2026, ordrett: «jeg
synes det er greit at ting går live herfra uten at jeg reviderer før det er
live. sparer mye tid»). Det flytter ansvaret, det fjerner det ikke:

- Hele sjekkrunden kjøres FØR push, ikke etter.
- Det som er sendt, verifiseres på den levende siden etterpå — ikke bare i
  byggeloggen.
- Rapporten sier hva som ble endret underveis og hva som ble vurdert
  annerledes enn bestilt.
- **Det som ikke lar seg reversere, spørs det fortsatt om.** DNS, måling,
  sletting av data, og alt som sender noe ut til kunder eller søkere.

### Squarespace er sagt opp (30.11.2026)

Her sto «Rør aldri DNS eller Squarespace». Squarespace-halvdelen er historie:
Pål sa opp abonnementet, og kontrollert samme dag er ingenting avhengig av
det. Alle treff på «squarespace» i `src/` er kommentarer om HVOR migrert
tekst kom fra — ingen lenke, intet bilde og ingen rute peker dit, og den
levende siden laster ingenting derfra.

**DNS-halvdelen står, og den er viktigere enn før.** Kontrollert 30.11.2026:
navnetjenerne er `ns01/ns02.one.com`, altså one.com og ikke Squarespace;
`www` er en CNAME til Vercel; og MX-ene er Google Workspace
(`aspmx.l.google.com`). Oppsigelsen rører derfor verken nettsted eller
e-post. Men DNS er nå den ene bryteren som kan ta ned både siden og
e-posten, og den ligger hos one.com. **Rør den aldri.**

### Indekseringssperren (historikk)

`src/lib/miljo.ts` holdt alle sider på `Disallow: /` og `noindex` fram til
cutover 02.10.2026. Sperren er åpnet med `NEXT_PUBLIC_TILLAT_INDEKSERING=true`
og skal bli stående åpen. Bryteren finnes fortsatt, og den styrer også om
GTM lastes — se `tillatSporing`. Ikke skru den av for å «teste noe».

## Omstart 15.09.2026 — design bygges fritt

Sidekomposisjonene ble revet. Fundamentet står. Bakgrunnen: den forrige
versjonen var forankret i dagens Squarespace-side på uttrykk, seksjons-
rekkefølge og copy, og det ga en side som etterlignet i stedet for å
konvertere.

**Briefens låsing av struktur gjelder ikke lenger.** Kapittel 6
(seksjonsrekkefølge), 9.1 (copy-rekkefølge) og 3.0.1 (forsidens seks
seksjoner) er satt til side. Seksjoner, sidelengde, antall sider og
navigasjon bestemmes ut fra hva som gir flere utfylte skjemaer.

**Disse låste rammene fra kapittel 0.3 består:**

- Pris skrives «30 000 kr/mnd», aldri med mva-notasjon
- Tre måneders oppsigelse, ingen bindingstid — begge eksplisitt på
  abonnementssiden
- Kontaktskjema → `/takk` er eneste inbound-strøm
- KPI er skjemaleads. Trafikk er ikke et suksessmål
- Produksjonskunder navngis aldri som SoMe-abonnenter
- Ikke finn på copy, tall, kundenavn, priser eller resultater

Briefen er fortsatt gyldig på søkeordsfordeling, avatarer og copy-protokollen:
Claude Code ber om copy, skriver den ikke selv. Manglende tekst er `TBD(...)`.

## Fundamentet som ikke skal rives

Dette er designuavhengig og dyrt å gjenskape. Rør det kun med grunn:

| Hva | Hvorfor |
|---|---|
| `next.config.ts` | Redirect-kartet er bygget på faktiske tall fra Search Console (Ahrefs-prosjekt 10162201), ikke på crawl-data eller hukommelse. Aliaset `/blogg/hvordan-markedsfore-bedrift` er dødt, men har alene 41 279 visninger og 255 søkeord, og 301-es til den kanoniske artikkelen. **Visninger er søkesynlighet, ikke lenkeverdi** — å blande dem har kostet to feilvurderinger, og `url_to` i en Ahrefs-rapport er ikke bevis på at adressen er vår. Se A63. |
| `src/app/api/skjema/route.ts` | POST med 303 gir ekte sidelasting på `/takk`. En serverhandling ville gitt klientside-navigasjon og drept GTM. Se A28. |
| `src/components/Sporing.tsx`, `TakkHendelse.tsx` | GTM-N4KGSS93 og GA4-hendelsen. 107+ historiske konverteringer henger på dem. |
| `src/lib/lead.ts` | Leadlevering på e-post. Verifisert ende-til-ende. |
| `src/lib/miljo.ts` | Indekseringssperren. |
| `src/components/Schema.tsx` | JSON-LD. Usynlig, men bærer entitetssignalene. |
| `scripts/` + CI | `content:check` og lenkesjekk. Begge verifisert i to retninger. |
| `src/styles/tokens/` | Merkevaren, ikke layouten. |
| `docs/` | Analysene. Å gjenskape dem koster dager. |

## Hva synligheten faktisk krever

Fire ting, ingen av dem visuelle:

1. **Adressene må finnes** — ruting, ikke design
2. **Bloggtekstene må overleve på sine URL-er** — kun bloggmalen
3. **`/takk` må være ekte sidevisning i samme GTM-container**
4. **NAP og Organization-schema må være konsistente** — bunntekst og markup

Alt annet står fritt: layout, farger, typografi, seksjoner, sidelengde,
bildebruk, navigasjon. Synlighet og design henger nesten ikke sammen.
