# Instruks til Claude Chat: vurder og fjern Meta-pikselen i GTM

Lim inn alt under streken i Claude Chat med nettlesertilgang. Pål må være
innlogget i Google Tag Manager og i Meta Business Manager i nettleseren først.

Bakgrunn og målinger: `docs/gtm-samtykke.md` (øverste seksjon, 18.12.2026) og
`docs/cutover.md` punkt 5.

---

Du skal gjøre to ting, i denne rekkefølgen, og den første avgjør om den andre
skal gjøres i det hele tatt:

1. **Kontrollere om Meta-pikselen har noe for seg.** Den delen er ikke en
   formalitet. Gjør den ordentlig, og stopp hvis svaret peker den veien.
2. **Hvis og bare hvis svaret er nei:** fjerne Meta-taggen fra
   GTM-containeren og publisere.

## Dette skal du IKKE gjøre — les før du begynner

- **Ikke slett pikselen i Meta Business Manager.** Du skal bare fjerne taggen
  som laster den fra nettsiden. Slettes pikselen hos Meta, ryker historikken
  og eventuelle målgrupper bygget på den, og det er ikke mulig å angre.
- **Ikke rør noen annen tagg i containeren.** GA4 (`G-1QJ6BRWGJ8`), Google Ads
  (`11026823614`), Clarity og HubSpot skal stå akkurat som de står.
- **Ikke rør samtykkeoppsettet** (Consent Mode-malen, utløsere, variabler).
- **Ikke rør noe som fyrer på `/takk`.** Den siden bærer 107+ historiske
  konverteringer og er den eneste målingen Reflektor har.
- **Ikke pause eller endre noen annonse eller noe annonsesett i Meta.** Du er
  der for å lese tall, ikke for å styre annonsering.
- **Ikke rør nettsiden, DNS, Vercel eller Squarespace.** Du har ingen ærend
  der.

## Fakta du ikke trenger å finne ut på nytt

Dette er kontrollert 18.12.2026 og trenger ingen gjentakelse:

- Pikselen er **572759520853896**. Den lastes i dag direkte av
  GTM-containeren **GTM-N4KGSS93** — kontrollert ved å lese hvilket skript som
  starter forespørselen. Den lå tidligere i Squarespace, men gjør ikke det nå.
- Cookien `_fbp` settes på reflektor.no med 15 måneders levetid **før**
  besøkende har svart på cookie-banneret.
- **29.09.2026 ble det avgjort at pikselen ikke skulle følge med** til den nye
  siden. Grunnlag: én konvertering på nettsiden i hele 2026, 34 av 36
  Meta-leads var Instant Forms som aldri sender noen til reflektor.no, og 46
  landingssidevisninger på ni måneder er for lite til å bygge en
  nettsidemålgruppe.
- **Etter cutover (02.10–17.12.2026)** har Meta-kontoen
  `act_1105292240226528` brukt 37 277 kr på kampanjen «Leads –
  SoMe-abonnement – okt 2026». Den har gitt **31 landingssidevisninger** og
  **null** pikselregistrerte leads på nettsiden.
- Annonsesettet bruker fire egendefinerte målgrupper, og **ingen av dem er
  bygget på nettsidetrafikk**: «Skjema åpnet, ikke sendt – 90d»,
  «Videoseere engasjert – SoMe-annonser okt26 – 365d», «IG-engasjement
  reflektor.no – 365d» og «FB-side engasjement Reflektor – 365d».

## Steg 1: kontroller om pikselen likevel har noe for seg

Tallene over er hentet gjennom et rapporteringsverktøy og kan være
ufullstendige. Du har tilgang til Meta Business Manager direkte. Sjekk disse
fem tingene der, og **noter svaret på hver enkelt**:

1. **Events Manager → pikselen 572759520853896 → Overview.** Har den mottatt
   noen hendelser de siste 90 dagene ut over `PageView`? Se spesielt etter
   `Lead`, `Contact`, `CompleteRegistration`, `Purchase` eller egendefinerte
   hendelser.
2. **Er Conversions API satt opp på pikselen?** (Events Manager →
   Settings → Conversions API.) Hvis det går hendelser inn gjennom API-et fra
   et annet system, er pikselen del av et oppsett du ikke ser fra nettsiden.
3. **Audiences → alle egendefinerte målgrupper.** Finnes det en målgruppe av
   typen «Website» bygget på denne pikselen? I så fall: hvor mange personer er
   i den, og **brukes den i et aktivt eller planlagt annonsesett?** En tom
   eller ubrukt målgruppe teller ikke.
4. **Ads Manager → alle kampanjer, også pausede og utkast.** Finnes det
   kampanjer satt opp til å optimalisere mot en pikselhendelse på nettsiden,
   eller som sender trafikk til reflektor.no i stedet for til et Instant Form?
5. **Er pikselen koblet til en katalog, en butikk eller et annet
   Meta-produkt?** (Events Manager → Settings → Connected assets.)

**Stopp og ikke slett noe** hvis ett eller flere av disse er sant:

- Pikselen har mottatt konverteringshendelser (ikke bare `PageView`) de siste
  90 dagene.
- Det finnes en nettsidemålgruppe med folk i som faktisk brukes i et
  annonsesett.
- Det kjører eller er planlagt en kampanje som optimaliserer mot en
  pikselhendelse på nettsiden.
- Conversions API eller en katalog henger på pikselen.

Skjer det: **ikke gjør steg 2.** Skriv til Pål hva du fant, med tall, og si at
alternativet da er å legge pikselen bak samtykke i stedet for å fjerne den —
framgangsmåten står i `docs/gtm-samtykke.md`.

Er alle fem svarene negative, altså at pikselen bare registrerer sidevisninger
og ikke mater noe som brukes: gå videre.

## Steg 2: fjern taggen i GTM

1. Gå til <https://tagmanager.google.com> og åpne containeren
   **GTM-N4KGSS93**.
2. **Tags** i venstremenyen. Finn taggen som laster Meta-pikselen. Den heter
   typisk noe med «Meta», «Facebook» eller «Pixel», og er enten av typen
   *Custom HTML* med `fbq('init', '572759520853896')` i koden, eller en
   malbasert «Meta Pixel»-tagg fra galleriet. **Åpne den og bekreft at
   pixel-ID-en er 572759520853896** før du gjør noe.
3. Se etter **flere** Meta-tagger. Det kan ligge en egen hendelsestagg i
   tillegg til basistaggen. Alle som hører til denne pikselen skal med.
4. Noter navnet på hver tagg du fjerner, og hvilken utløser den stod på. Pål
   skal ha den listen.
5. Slett taggene. Hvis en utløser eller variabel **bare** ble brukt av disse
   taggene, kan den også slettes — men er du i tvil, la den stå. En ubrukt
   utløser gjør ingen skade.
6. **Submit** → gi versjonen navnet
   `Fjernet Meta-piksel 572759520853896` og beskrivelsen
   `Besluttet 29.09.2026. Null pikselleads og ingen nettsidemålgruppe i bruk,
   kontrollert på nytt 18.12.2026.` → **Publish**.

## Steg 3: kontroller at det virket

1. Åpne <https://www.reflektor.no> i et **nytt inkognitovindu**.
2. Åpne utviklerverktøyene → **Network** → filtrer på `facebook`.
3. **Ikke** svar på cookie-banneret. Vent ti sekunder, rull litt nedover.
4. Riktig resultat: **ingen forespørsel til `connect.facebook.net`.**
5. Gå til **Application → Cookies → https://www.reflektor.no**. Riktig
   resultat: **ingen `_fbp`.**
6. Kontroller til slutt at resten fortsatt virker: last `/takk` direkte i
   samme vindu og se at `www.googletagmanager.com` lastes der. Gjør den ikke
   det, har du truffet noe du ikke skulle — si fra til Pål med en gang.

Besøkende som allerede har `_fbp` i nettleseren beholder den til den utløper.
Det er ikke noe du kan gjøre noe med fra GTM, og det skal du ikke forsøke.

## Rapporter tilbake

Skriv kort til Pål:

- Hva de fem kontrollene i steg 1 ga. Ett tall eller ett ja/nei per punkt.
- Om du slettet noe, og i så fall navnet på hver tagg.
- Hva kontrollen i steg 3 viste.
- Om du stoppet underveis: hvorfor, og hva du anbefaler.

Ikke skriv en gjennomgang av alt du gjorde underveis. Pål vil ha svaret.
