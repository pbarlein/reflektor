import { RUBRIKKER, antallUgodkjente } from "@/content/rubrikker";
import { hentBruker } from "@/lib/tilgang";

/**
 * Bunnfeltet. Kort, med opplysningen som betyr noe: hvor mye innhold som
 * ikke er kvalitetssikret.
 *
 * Tallet står på hver side fordi det er lett å glemme at det bare synker
 * hvis noen gjør noe. En teller nederst er den billigste påminnelsen som
 * finnes.
 *
 * ── NEVNEREN VAR FEIL, OG LØSTE SEG 16.12.2026 ────────────────────────────
 *
 * Det sto «14 av 50 rubrikker er fagutkast». De 14 var talt blant de 16
 * PUBLISERTE, ikke blant alle 50 — setningen leste som om 36 rubrikker var
 * i orden, mens 34 av dem ikke var publisert i det hele tatt.
 *
 * De 34 er nå slettet, og da er alt som finnes, publisert. Nevneren og
 * telleren har endelig samme grunnlag, og setningen er sann uten forbehold.
 *
 * Lærdommen står igjen selv om tallene har flyttet seg: en teller skal
 * aldri kunne ta feil i retning av at jobben ser mindre ut enn den er.
 */
export async function Bunnfelt() {
  const bruker = await hentBruker();
  if (!bruker) return null;

  const utkast = antallUgodkjente();

  return (
    <footer className="mt-24 border-t border-kant bg-dempet py-10">
      <div className="mx-auto flex w-full max-w-[88rem] flex-col gap-3 px-5 text-[0.8125rem] text-blekk-dempet sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>
          Reflektor internt — kun for ansatte. Ikke del lenker utenfor huset.
        </p>
        <p>
          {utkast === 0 ? (
            "Alt innhold er kvalitetssikret."
          ) : (
            <>
              <span className="font-medium text-varsel">{utkast}</span> av{" "}
              {RUBRIKKER.length} rubrikker er fagutkast som må kvalitetssikres.
            </>
          )}
        </p>
      </div>
    </footer>
  );
}
