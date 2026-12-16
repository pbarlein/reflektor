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

            VEKT OG SKARPHET — OPPDATERT 16.12.2026 ETTER AT PÅL MELDTE AT
            FILMEN VAR USKARP. Den var det, og årsaken var ikke
            komprimeringen: klippet lå i 720 px bredde og BLE FORSTØRRET av
            nettleseren. Målt på flaten det faktisk vises i:

              iPhone 390 px @3x   1 026 px bredde  → 720 strukket 1,43x
              iPad 834 px @2x     1 572 px bredde  → strukket 2,18x
              laptop 1440 px @2x    874 px bredde  → strukket 1,21x

            Klippet er nå 900 px bredt. Oppløsning slår komprimering her:
            målt mot originalen i iPhone-størrelse gir 900 px CRF 36 bedre
            bilde enn 1080 px CRF 34, og på 166 kB mindre. 900 px er valgt
            fordi 1 080 px koster dobbelt uten å gi mer der det telles.

              720 CRF36 (før)   738 kB   SSIM 0,946
              900 CRF36 (nå)  1 047 kB   SSIM 0,959
              900 CRF35       1 167 kB   SSIM 0,962   — 120 kB for 0,004
              900 CRF34       1 300 kB   SSIM 0,966

            LASTETIDEN ER MÅLT FØR OG ETTER, strupet til 1,6 Mbit/s og
            150 ms svartid: LCP 676 → 684 ms, og filmen begynner å spille
            etter 2 864 → 2 860 ms. Begge uendret. Overført på førstelast
            gikk fra 1,16 til 1,52 MB.

            LCP-ELEMENTET ER IKKE LENGER DETTE KLIPPET, og den gamle
            merknaden her sa at det var. Målt 16.12.2026 er det et avsnitt
            i tekstspalten. Heroen ble strammet 10.12.2026, og da gikk
            teksten forbi. Endres klippet igjen, mål LCP på nytt — men vit
            at den gamle begrunnelsen for å kode det hardere enn de andre ikke
            lenger holder.

            HISTORIKK: CRF 33 → 36 den 04.10.2026 tok fila fra 1 011 til
            738 kB. Den avveiningen var riktig for 720 px; den var bare
            gjort på feil oppløsning.

            PLAKATEN FULGTE MED. Den lå i 540 px og ble strukket 1,9x på
            iPhone — altså mer uskarp enn filmen, og det er plakaten man
            ser først. Samme bilderute, seks sekunder inn i klippet, ligger
            nå i 900 px: 58 → 99 kB.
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
