import { Container } from "@/components/Container";
import { knappeklasser } from "@/components/Knapp";
import { Klipp } from "@/components/Klipp";
import { TbdMarkor, hentTekst } from "@/components/Slot";

import { front } from "@/content/sider/front";
import { tilbud } from "@/content/site";
import { SEKSJONSLUFT } from "./rytme";

/**
 * Heroen: posisjonering i øvre halvdel av første skjerm.
 *
 * Utskilt fra page.tsx 16.09.2026. Begrunnelsene for alt i denne seksjonen
 * står i kommentarene under — de fulgte med flyttingen og er ikke endret.
 */
export function Hero() {
  return (
    <>
      {/* 1 · HERO — posisjonering i øvre halvdel av første skjerm.
        Rytmen varierer bevisst mellom seksjonene: jevn vertikal padding
        overalt er et malsignal. Forholdet mellom største og minste
        seksjonsrytme her er omtrent 3:1. */}
      <section className={`hero-rytme pt-16 sm:pt-24 ${SEKSJONSLUFT}`}>
        <Container>
          {/*
          Tekst og klipp side om side, begge innenfor containeren, så
          venstre- og høyrekant flukter med arbeidsseksjonen under.

          `items-stretch` er poenget: figuren arver høyden fra tekstspalten,
          og klippet beskjæres med object-cover til den høyden. Da fyller
          det rammen uten at heroen vokser, og uten at et 9:16-format
          dikterer hvor høy førsteskjermen blir.

          7/5-delingen og ikke 6/6: teksten bærer posisjoneringen og skal
          ha mest plass. NN/g-tallene sier at 57 % av visningstiden ligger
          over folden, og over 65 % av den i øvre halvdel — det er teksten
          som må stå der, ikke bildet.
        */}
          <div className="grid items-stretch gap-10 lg:grid-cols-[7fr_5fr] lg:gap-14">
            <div>
              <h1 className="max-w-4xl text-[2.75rem] leading-[1.04] sm:text-6xl sm:leading-[1.02] lg:text-[4.25rem] lg:leading-[1.0]">
                {/* Kursiv, ikke oransje. Instrument Serif har en ekte kursiv, og
              den er den naturlige uthevingen i et seriffsnitt. Det frigjør
              aksentfargen til CTA-en alene — oransje to steder i samme
              viewport svekker knappen, som er det ene stedet fargen skal
              bety «trykk her». */}
                Sosiale medier – <em>nesten</em> på autopilot.
              </h1>

              <p className="hero-ingress mt-7 max-w-xl text-lg text-blekk-dempet">
                {hentTekst(front, "front.hero.sub") ?? (
                  <TbdMarkor id="front.hero.sub" />
                )}
              </p>

              <div className="hero-handling mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
                {/*
            Knappen bytter utseende når teksten mangler. Grunnen er ikke
            kosmetisk: TBD-markøren er oransje på lys flate, og inne i en
            oransje knapp blir den usynlig. Da ser previewen ut som en
            ferdig knapp uten tekst, i stedet for som en manglende slot.
            Preview er flaten Pål vurderer på — det skal være umulig å tro
            at noe er ferdig når det ikke er det.
          */}
                {hentTekst(front, "front.hero.cta") ? (
                  <a
                    href="#kontakt"
                    className={knappeklasser()}
                  >
                    {hentTekst(front, "front.hero.cta")}
                  </a>
                ) : (
                  <span className="inline-block rounded-interaktiv border border-dashed border-aksent px-7 py-3.5">
                    <TbdMarkor id="front.hero.cta" />
                  </span>
                )}
                {/* Prisen står allerede her. Selvkvalifisering, og AEO vekter det. */}
                <p className="tracking-[0.02em] text-blekk-dempet">
                  {tilbud.prisPerManed.toLocaleString("nb-NO")} kr/mnd · ingen
                  bindingstid
                </p>
              </div>

              {/*
          Beviset står som SETNING, ikke som logorekke. Den tidligere
          rekken med sju navn sto rett under denne linjen og sa nesten det
          samme — fem av navnene var de samme.

          Setningen er dessuten det tryggere av de to: «Produserer foto og
          video for …» sier eksplisitt hva kundeforholdet ER. En bar rekke
          med navn under et tilbud om månedsabonnement inviterer til å lese
          dem som abonnenter, og det ville vært en feilaktig referanse.
        */}
              <p className="hero-bevis mt-10 max-w-xl text-sm tracking-[0.02em] text-blekk-dempet">
                {hentTekst(front, "front.hero.proof") ?? (
                  <TbdMarkor id="front.hero.proof" />
                )}
              </p>
            </div>

            {/*
            Heroklippet er det ENESTE som spiller uten IntersectionObserver.
            Det er over folden fra første sekund, så det finnes ingen
            «kommer i synsfeltet»-hendelse å vente på. Derfor også
            preload="metadata" og ikke "none": her er ventetiden synlig.

            Fortsatt dekorativt — informasjonen ligger i teksten ved siden
            av, og klippet er uten lyd.

            SKARPHET — FIRE RUNDER, 16.–18.12.2026. Pål meldte «noe
            blurry», «ganske grainy», «blurry på desktop», og til slutt
            «noen raske frames før den fryser». Fire ulike feil, og den
            siste var min, forårsaket av fiksen på den tredje.

            RUNDE 1 — OPPLØSNING. Klippet lå i 720 px og ble forstørret.
            Flaten det faktisk vises i, i device-piksler:

              iPhone 390 @3x    1 026 px
              iPad 834 @2x      1 572 px
              desktop, alle       874 px
              desktop 1x          437 px

            Desktop-tallet er ikke vindusavhengig: figuren er låst til
            437 css px fra lg og oppover, så 874 på retina er taket.

            RUNDE 2 — BLOKKARTEFAKTER. CRF 36 ga synlige 8x8-blokker i
            flate flater (hvit dunjakke 3,5 s, overskyet himmel 2,7 s).
            Feilen i runde 1 var å måle SSIM nedskalert til mobilstørrelse:
            den nedskaleringen skjuler nettopp blokker.

            RUNDE 3 — OPPLØSNING IGJEN, OG DETTE ER DEN VIKTIGE. 900 px
            vises ~1:1 på desktop. 1:1 er IKKE optimalt for video. Koder
            man i 1 440 px og lar nettleseren skalere ned til 874, blir to
            ting bedre samtidig: ekte detalj overlever (hårstrå, glidelås,
            HOKA-logoen i 6,2 s), og det som er igjen av kompresjonsstøy
            midles bort i nedskaleringen. Derfor tåler 1 440 px HØYERE CRF
            enn 900 px gjorde — CRF 32 i 1 440 har null synlige blokker i
            himmelen, der CRF 32 i 900 fortsatt hadde dem.

            Målt mot tapsfri referanse i ekte visningsstørrelse:

                              fil     desktop 874   iPhone 1026
              900 CRF30   1 937 kB        0,976         0,976
              1440 CRF34  2 716 kB        0,978         0,977
              1440 CRF33  2 993 kB        0,980         0,979
              1440 CRF32  3 297 kB        0,982         0,982   ← frøs
              1080 CRF28  3 208 kB        0,985         0,984   ← valgt
              1440 CRF30  4 044 kB        0,986         0,985

            SSIM undervurderer gevinsten her: 1 440 CRF 34 scorer så vidt
            over 900 CRF 30, men er visuelt tydelig skarpere ved 1:1-
            sammenligning. Tallene er gulvet, ikke fasiten.

            Prøvd og forkastet: 720/800/1080/1200 px på flere CRF-nivåer
            (1 200 px faller av på iPhone), hqdn3d-støyfjerning før koding
            (sparte 7 kB) og sterkere deblokkfilter (mykere kanter, ikke
            færre blokker).

            RUNDE 4 — H.264-NIVÅ. DETTE ER DEN VIKTIGSTE LÆRDOMMEN HER.
            1 440x2560 er 14 400 makroblokker per bilde. «-preset
            veryslow» bruker 16 referansebilder, og 16 bilder à 14 400
            blokker får ikke plass i dekoderbufferet før på NIVÅ 6.0.
            x264 hevet nivået i stillhet. Nivå 6.0 er laget for 8K og
            dekodes ikke i maskinvare av Safari, iOS eller de fleste
            nettlesere — filmen viste noen bilder og frøs.

            INGEN AV MÅLINGENE FANGET DET. SSIM, lastetid, spillestart,
            hakk-telling og skjermbilde var alle grønne, fordi headless
            Chromium falt tilbake til programvaredekoding uten å si fra.
            Lærdommen: mål nivået i fila, ikke bare hvordan den ser ut.
            `tests/videoniva.test.ts` leser nå nivået rett ut av
            avcC-boksen i hvert eneste klipp i public/ og feiler over 5.1.

            LØSNINGEN GJORDE BILDET BEDRE, ikke dårligere: 1 080x1920 er
            8 100 blokker og får plass på nivå 4.0, og 1 080 px CRF 28
            scorer HØYERE enn 1 440 px CRF 32 på begge visningsstørrelser
            — på 89 kB mindre. Den opprinnelige avveiningen i runde 3 var
            altså også feil, bare ikke synlig feil.

            Koding: -preset veryslow -crf 28 -profile:v high -level 4.0
            -x264-params aq-mode=3:aq-strength=1.0. `-level` er IKKE
            valgfri her: uten den velger x264 nivå selv.

            KOSTNADEN, MÅLT, MEDIAN AV TRE, 22 s observasjon:

                             spillestart        hakk
              1,6 Mbit/s     5,0 → 11,1 s      2 → 3
              5 Mbit/s       1,63 → 1,88 s     2 → 2
              12 Mbit/s      1,22 → 1,32 s     2 → 2

            To «hakk» er loop-grensen og finnes i begge versjoner. Det
            tredje, på 1,6 Mbit/s, er ekte. Over 5 Mbit/s er forskjellen
            borte.

            HVORFOR DET LIKEVEL ER RIKTIG: Search Console 01.11–15.12.2026
            gir 155 klikk fra desktop mot 78 fra mobil. To tredeler av
            søketrafikken sitter på den skjermen der 1 440 px betaler seg,
            og de sitter som regel på bredbånd.

            LCP ER IKKE PÅVIRKET og skal ikke forveksles med dette.
            LCP-elementet er et avsnitt i tekstspalten, ikke klippet —
            heroen ble strammet 10.12.2026 og da gikk teksten forbi. Målt
            på levende side: 324 ms på 4G, 692 ms på treg 3G, CLS 0.
            Endres klippet igjen: mål på nytt, og mål spillestart og hakk
            i tillegg, ikke bare LCP.

            HISTORIKK: CRF 33 → 36 den 04.10.2026 (1 011 → 738 kB) ble
            avgjort på 720 px med SSIM i mobilstørrelse. Begge delene
            gjorde at blokkene ikke ble sett.

            PLAKATEN. Lå i 540 px, så 900 px, nå 1 440 px — og hentes fra
            ORIGINALEN, ikke fra den komprimerte mp4-en. Samme bilderute
            (6,0 s, kontrollert ved rutesammenligning hver gang).
            SSIM mot tapsfri: 0,945 → 0,985 → 0,990. 58 → 132 → 203 kB.
          */}
            {/*
            Klippet ligger ABSOLUTT inne i figuren. Uten det bestemmer
            videoens eget 9:16-format hvor høy raden blir, og heroen vokser
            til nesten 1 400 px. Nå arver figuren høyden fra tekstspalten,
            og klippet beskjæres til den — som var hele poenget med å legge
            dem side om side.
          */}
            <figure className="relative h-[26rem] overflow-hidden rounded-flate bg-flate-dempet sm:h-[32rem] lg:h-auto">
              <Klipp sti="/reels/antonburst" ivrig />
            </figure>
          </div>
        </Container>
      </section>
    </>
  );
}
