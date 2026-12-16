import {
  I_DRIFT,
  TIL_GJENNOMGANG,
  antallUgodkjente,
} from "@/content/rubrikker";
import { hentBruker } from "@/lib/tilgang";

/**
 * Bunnfeltet. Kort, med opplysningen som betyr noe: hvor mye innhold som
 * ikke er kvalitetssikret.
 *
 * Tallet står på hver side fordi det er lett å glemme at det bare synker
 * hvis noen gjør noe. En teller nederst er den billigste påminnelsen som
 * finnes.
 *
 * ── NEVNEREN VAR FEIL, OG RETTET 16.12.2026 ───────────────────────────────
 *
 * Det sto «14 av 50 rubrikker er fagutkast». De 14 er riktige, men de er
 * talt blant de 16 PUBLISERTE — ikke blant alle 50. Setningen leste derfor
 * som om 36 rubrikker var i orden, mens 34 av dem ikke er publisert i det
 * hele tatt og venter på gjennomgang.
 *
 * Feilen gjorde jobben mindre enn den er, og det er den retningen en teller
 * aldri skal ta feil i. Nå står begge tallene, hver med sin egen nevner.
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
          {utkast === 0 && TIL_GJENNOMGANG.length === 0 ? (
            "Alt innhold er kvalitetssikret."
          ) : (
            <>
              <span className="font-medium text-varsel">{utkast}</span> av{" "}
              {I_DRIFT.length} publiserte rubrikker er fagutkast.{" "}
              {TIL_GJENNOMGANG.length > 0 && (
                <>
                  <span className="font-medium text-varsel">
                    {TIL_GJENNOMGANG.length}
                  </span>{" "}
                  til venter på gjennomgang.
                </>
              )}
            </>
          )}
        </p>
      </div>
    </footer>
  );
}
