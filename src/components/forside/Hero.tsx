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

            SKARPHET — TO RUNDER SAMME DAG, 16.12.2026. Pål meldte først
            at filmen var uskarp, så at den var «ganske grainy». To ulike
            feil, og den andre var den store.

            RUNDE 1 — OPPLØSNING. Klippet lå i 720 px og ble forstørret av
            nettleseren. Målt på flaten det faktisk vises i:

              iPhone 390 px @3x   1 026 px bredde   720 strukket 1,43x
              iPad 834 px @2x     1 572 px bredde   strukket 2,18x
              desktop (alle)        874 px bredde   strukket 1,21x

            Desktop-tallet er ikke vindusavhengig: figuren er låst til
            437 css px fra lg og oppover, så 874 device px på retina er
            taket. 900 px dekker desktop helt og iPhone nesten.

            RUNDE 2 — KOMPRIMERING, OG DET VAR HER FEILEN LÅ. Runde 1
            beholdt CRF 36, og konklusjonen «oppløsning slår komprimering»
            ble målt med SSIM nedskalert til mobilstørrelse. Den
            nedskaleringen skjuler nettopp blokkartefakter. På desktop
            vises klippet ~1:1, og da er 8x8-blokkene synlige — mest i
            flate flater: hvit dunjakke (3,5 s) og overskyet himmel
            (2,7 s). Det var det Pål så.

            Målt mot TAPSFRI referanse i ekte visningsstørrelse:

                               fil      desktop 874   iPhone 1026
              900 CRF36    1 047 kB         0,957         0,958
              900 CRF32    1 560 kB         0,971         0,970
              900 CRF30    1 937 kB         0,976         0,976   ← valgt
              720 CRF27    1 870 kB         0,977         0,976
              800 CRF29    1 779 kB         0,976         0,975

            720 px CRF 27 scorer like høyt på 67 kB mindre, men SSIM
            premierer glatt framfor detaljert når bildet er oppskalert;
            hårstrå og tekstur er synlig finere på 900. Derfor 900.

            Prøvd og forkastet: hqdn3d-støyfjerning før koding (sparte
            7 kB — originalen er allerede ren etter 2,4x nedskalering) og
            sterkere deblokkfilter på CRF 32/33 (blokkene ble ikke borte,
            bare mykere i kantene).

            Koding: -preset veryslow -crf 30 -x264-params
            aq-mode=3:aq-strength=1.0. aq-mode 3 flytter bits til flate og
            mørke felt, altså dit problemet var.

            DETTE KOSTER LASTETID, OG TALLET SKAL IKKE BORTFORKLARES.
            Strupet til 1,6 Mbit/s og 150 ms svartid, median av tre:

              LCP               688 ms  (var 676 ms med 720 px CRF 36)
              filmen spiller    5 053 ms  (var 2 926 ms)
              overført totalt   2,16 MB  (var 1,16 MB)

            LCP er uendret fordi LCP-elementet IKKE lenger er dette
            klippet — det er et avsnitt i tekstspalten etter at heroen ble
            strammet 10.12.2026. Den gamle merknaden her påsto at klippet
            var LCP. Det er rettet. Endres klippet igjen: mål på nytt.

            De 2,1 sekundene ekstra før filmen spiller gjelder treg
            mobillinje. Plakaten er skarp og vises med én gang, så ruta er
            aldri tom. Blir dette for dyrt, er den billigste knappen å
            korte klippet fra 8 s — ikke å skru CRF opp igjen.

            HISTORIKK: CRF 33 → 36 den 04.10.2026 tok fila fra 1 011 til
            738 kB, og den avveiningen ble gjort på 720 px med SSIM i
            mobilstørrelse. Begge delene gjorde at blokkene ikke ble sett.

            PLAKATEN. Lå i 540 px og ble strukket 1,9x — mer uskarp enn
            filmen, og det er plakaten man ser først. Nå 900 px, og hentet
            fra ORIGINALEN i stedet for fra den komprimerte mp4-en: samme
            bilderute (6,0 s, kontrollert ved rutesammenligning), SSIM
            0,945 → 0,985 for 27 kB. 58 → 132 kB.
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
