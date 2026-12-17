<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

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
   URL. **Utført 02.10.2026** (cutover). Se `docs/cutover.md`, som også
   forklarer hvorfor unntaket ikke opphever regelen for de tre andre.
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

Tallene er estimater og etterslepende, GSC er ikke koblet til, og alt som er
bygget i 2026 har ennå ingen tall. Fravær av data er ikke bevis på fravær av
verdi. Bruk Ahrefs til å finne URL-er med lenker som må redirigeres – ikke til
å avgjøre hva siden skal handle om.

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

**Hentet hit 17.12.2026, og den gjelder internsiden også.** Der er leseren
en ansatt, ikke en kunde, og det skjerper regelen snarere enn å myke den
opp: en arbeidsmåte som beskrives som et kompromiss overfor egne folk, blir
ikke fulgt. Samme sted gjelder forbudet mot påstander vi ikke har tall for —
internsiden skal ikke oppgi hvor lang tid noe «vanligvis» tar uten at noen
har målt det.

## Slik skal svar skrives (bestilt av Pål 27.09.2026)

Pål er ikke teknisk og bruker for lang tid på å lese. **Kort, konkret, og kun
det som betyr noe.**

- Svar på det han spurte om. Ikke rapporter alt som ble gjort underveis.
- Én anbefaling, ikke en gjennomgang av alternativene.
- Ingen kodeord, filnavn eller tabeller med mindre han ber om det.
- Trenger han en avgjørelse: still spørsmålet på én linje.
- Det lange hører hjemme i `docs/` og i commit-meldingen, ikke i chatten.

**Hentet hit 17.12.2026.** Den manglet på denne branchen, og det syntes:
svarene herfra har vært lange, med tabeller og filnavn Pål ikke hadde bedt
om. Regelen rører ikke kravet lenger nede om å si hva som IKKE er gjort —
den resten skal med, men i rene ord og uten gjennomgang av veien dit.

## Praktisk

- Alt tekstinnhold bor i `src/content/site.ts`, ikke i komponentene. Felt merket
  UAVKLART er plassholdere som ikke er godkjent av kunden.
- Redirect-kartet ligger i `next.config.ts`.
- Nettverksnivået er **Custom** (satt 15.09.2026). reflektor.no, Dropbox-
  innhold, vercel.app og researchkildene er åpne. Det betyr at dagens side kan
  leses direkte, og at media kan hentes fra Dropbox — se `docs/media.md`.
  Nivået leses ved sesjonsstart; endres det tilbake til Trusted, faller begge
  deler bort igjen.

## Hva som faktisk går live herfra

Her sto «Ingenting skal gå live», og tre punkter under som alle var utdaterte.
**Rettet 17.12.2026** etter en kontroll mot DNS, Vercel og produksjonsbranchen.
Teksten hadde overlevd cutover med over to måneder, og den fikk minst én
sesjon til å melde den levende siden som et regelbrudd.

**reflektor.no er live på Vercel, og har vært det siden 02.10.2026.** DNS
peker på Vercel for både apex og `www`, `NEXT_PUBLIC_TILLAT_INDEKSERING=true`
er satt, og 301-en fra `/sosiale-medier-byra` er inne. Loggen fra dagen står i
`docs/cutover.md`.

### To brancher, to prosjekter, ingen `main`

Dette er det som er lett å ta feil av, og det er verdt å lese før første push:

| Branch | Vercel-prosjekt | Hva den serverer |
|---|---|---|
| `claude/reflektor-new-website-10fmt0` | `reflektor-ny` | reflektor.no og www |
| `claude/beautiful-lovelace-dy56f2` (denne) | `reflektor-intern` | `reflektor-intern.vercel.app` |

- **Det finnes ingen `main` på remoten.** Standardbranchen er
  `claude/reflektor-new-website-10fmt0`, og den er samtidig produksjonsbranch
  for salgssiden. En eldre formulering her ba om «arbeid på branch, ikke
  `main`» — den navnga en branch som ikke eksisterer, og ga falsk trygghet.
- **De to branchene deler ingen historikk.** Ikke «ligger bak» — de har ingen
  felles stamfar. `intern/` finnes bare her, og `src/` i denne branchen er en
  kopi av salgssiden fra før cutover. **Mål aldri den levende siden ved å lese
  `src/` herfra**, og ikke merge branchene uten at Pål har bestemt hvordan.
- **Hver push på denne branchen går rett på lufta for internsiden.** Vercel
  bygger et deploy med `target: production` mot
  `reflektor-intern.vercel.app` på minuttet. Prosjektet har verken passord-
  eller SSO-sperre i Vercel: porten er sidens egen innlogging. Hele
  sjekkrunden hører derfor hjemme FØR push, ikke etter.
- Internsiden er `noindex` ubetinget, og `robots.txt` ligger bevisst utenfor
  innloggingsporten — se kommentaren i `intern/src/proxy.ts`.

### Pål reviderer ikke før det går live

Bestilt 30.11.2026 for salgssiden, ordrett: «jeg synes det er greit at ting går
live herfra uten at jeg reviderer før det er live. sparer mye tid».
**Utvidet til internsiden 17.12.2026**, på spørsmål, ordrett: «Ja, gjelder
begge».

Det flytter ansvaret, det fjerner det ikke:

- Hele sjekkrunden kjøres FØR push, ikke etter.
- Det som er sendt, verifiseres på den levende siden etterpå — ikke bare i
  byggeloggen.
- Rapporten sier hva som ble endret underveis og hva som ble vurdert
  annerledes enn bestilt.
- **Det som ikke lar seg reversere, spørs det fortsatt om.** DNS, måling,
  sletting av data, og alt som sender noe ut til kunder eller søkere.

For internsiden er det siste punktet verdt å lese en gang til: leserne er
kolleger. En rubrikk som sier noe feil om hvordan en kunde skal håndteres,
rekker å bli fulgt før noen oppdager det.

### DNS: den ene bryteren som står igjen

Squarespace-abonnementet er sagt opp 30.11.2026. Det er kontrollert på
salgssidens branch samme dag — ingenting der er avhengig av det — og den
kontrollen er ikke gjentatt her.

I `src/` på DENNE branchen står det derimot sju treff på «squarespace», og
ett av dem er ikke en kommentar: `src/app/blogg/[slug]/page.tsx` viser
«Innholdet er ikke migrert fra Squarespace ennå.» som tekst på siden.
Migreringen skjedde 21.09.2026. Teksten når ingen: salgssiden bygges fra den
andre branchen, og `reflektor-intern` bygger `intern/` (rotmappen er satt i
Vercel, ikke i repoet — det ligger ingen `vercel.json` her). Men den er nok et
eksempel på hvorfor `src/` her ikke skal leses som fasit.

**DNS-halvdelen står, og er viktigere enn før.** Navnetjenerne er
`ns01/ns02.one.com`, `www` er CNAME til Vercel, og MX-ene er Google Workspace.
DNS er nå den ene bryteren som kan ta ned både siden og e-posten, og den
ligger hos one.com. **Rør den aldri.**

### Indekseringssperren (historikk)

`src/lib/miljo.ts` holdt alle sider på `Disallow: /` og `noindex` fram til
cutover. Sperren er åpnet og skal bli stående åpen. Bryteren finnes fortsatt,
og den styrer også om GTM lastes — se `tillatSporing`. Ikke skru den av for å
«teste noe».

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
| `next.config.ts` | Redirect-kartet er bygget på faktiske visningstall fra Search Console, ikke på crawl-data. `/tjenester/produktfoto` alene har 1 935 visninger. |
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

## Arbeidsmåte: ferdig betyr ferdig

Salgssidens branch har en egen seksjon, «Påbegynt arbeid fullføres» (bestilt
27.09.2026), som sier det samme med færre ord: pågående arbeid krympes ikke
for å rekke nye oppgaver, og rekker du ikke alt, sier du hva som gjenstår.
Den er bevisst ikke kopiert hit 17.12.2026 — seksjonen under er dagen etter,
mer detaljert, og siterer bestillingen ordrett. To seksjoner om samme regel
er verre enn én.

Bestilt 28.09.2026, etter at flere oppgaver kom inn mens én var i arbeid:
«gjør alle oppgaver du får 100%, og ikke forhast deg fordi to-do-listen blir
større. jeg har god tid, og kvalitet på det du gjør er avgjørende».

Det er en rangering, og den er entydig: **kvalitet slår tempo, alltid.**
Praktisk betyr det:

- **En voksende kø er ikke en grunn til å skynde seg.** Kommer det tre nye
  oppgaver mens du holder på med én, blir den første ikke mindre viktig av
  det. Gjør den ferdig først.
- **Ferdig inkluderer kontrollen.** Typesjekk, lint, tester og bygg i begge
  prosjektene — og for alt som har et utseende: se på det i en ekte
  nettleser før du sier det er gjort. Flere feil i dette prosjektet er
  funnet i skjermbildet, ikke i koden.
- **En endring gjelder alle stedene den finnes.** Samme setning står ofte i
  både `src/content/site.ts` og en rubrikk under `intern/src/content/`, og
  noen ganger i en malinstruks i tillegg. Søk opp alle forekomster før du
  sier deg ferdig; to steder som sier ulike ting er verre enn to steder som
  begge er utdaterte.
- **Si hva som IKKE er gjort.** Blir noe stående halvferdig, skal det stå i
  svaret med rene ord. Et «ferdig» som ikke holder, koster mer enn en
  ærlig rest.

## Copy: unngå byråvås

Bestilt 28.09.2026. Teksten skal bygge intern troverdighet, og da er
selgende formuleringer det dyreste som kan stå der. Disse mønstrene er
luket ut og skal ikke tilbake:

- **Abstrakt substantiv som helt**: «Ærligheten er salgsargumentet — ikke et
  forbehold vi helst skulle vært foruten.» Skriv konsekvensen i stedet: «En
  kunde som vet hva hen ikke får, blir sjeldnere skuffet tre måneder ut.»
- **Superlativ uten dekning**: «den mest effektive kombinasjonen som
  finnes». Si hva den faktisk gjør, ikke hvor den rangerer.
- **Samme retoriske figur om igjen**: «den billigste X som finnes» sto fire
  steder. Gjentakelsen er i seg selv det som avslører maskinskrevet tekst.

Tankestrek-antitesen er IKKE forbudt. «Ring — ikke send melding og vent» er
konkret instruks, og «spør kundeansvarlig før du filmer — ikke etter» sier
noe man kan handle på. Det er den tomme varianten som skal bort: den som
roser oss i stedet for å si hva som skjer.
