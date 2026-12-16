import { norskDato } from "@/lib/datoformat";
import type { Standard } from "@/content/standarder";

/**
 * «Standarden» på en faseside — i to tilstander.
 *
 * ── SEKSJONEN SKJULES ALDRI ───────────────────────────────────────────────
 *
 * Den står først på hver faseside fordi den er det siden er til for. Er den
 * tom, er det fristende å la den være — men da ser siden ferdig ut, og
 * hullet blir usynlig. Hullene ER dagsordenen for månedstimene.
 *
 * ── UTKASTET SKAL VÆRE LETT Å SI NEI TIL ──────────────────────────────────
 *
 * Overskriftene står i halv styrke og under en merkelapp som sier «utkast».
 * Det er bevisst: en foreslått overskrift som er satt like tungt som en
 * vedtatt, leses som en beslutning noen har tatt. Ingen har tatt den.
 *
 * Spørsmålet under hver overskrift er det som gjør forslaget brukbart.
 * «Skriv standarden for opptak» er en kveldsjobb ingen setter i gang med.
 * «Hva må være på plass før første tagning?» er fem minutter.
 */
export function Standarden({
  standard,
  omraadet,
}: {
  standard: Standard;
  omraadet: string;
}) {
  const skrevet = standard.avsnitt.length > 0;

  return (
    <section className="mt-12">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h2 className="font-sans text-[0.75rem] font-semibold tracking-[0.12em] text-blekk uppercase">
          Standarden
        </h2>
        {skrevet && standard.vedtatt && standard.eier && (
          <p className="font-sans text-[0.75rem] text-blekk-svak">
            Vedtatt {norskDato(standard.vedtatt)} · {standard.eier}
          </p>
        )}
      </div>

      {skrevet ? (
        <div className="mt-4 flex flex-col gap-7">
          {standard.avsnitt.map((a) => (
            <article key={a.overskrift}>
              <h3 className="text-[1.125rem] font-medium text-blekk">
                {a.overskrift}
              </h3>
              <p className="mt-1.5 max-w-[62ch] text-[0.9375rem] leading-relaxed text-pretty text-blekk-dempet">
                {a.tekst}
              </p>
            </article>
          ))}
        </div>
      ) : (
        <div className="mt-4 rounded-flate border border-dashed border-kant px-5 py-5">
          <p className="max-w-[62ch] text-[0.9375rem] leading-relaxed text-pretty text-blekk-dempet">
            Ingenting er vedtatt for {omraadet} ennå. Magne tar det i
            månedstimene — én time per produsent, der han ser på arbeidet mens
            det gjøres. Det som blir bestemt, havner her med dato og eier.
          </p>

          <div className="mt-6 border-t border-kant pt-5">
            <p className="font-sans text-[0.6875rem] font-semibold tracking-[0.12em] text-blekk-svak uppercase">
              Utkast — eksempler, ikke vedtak
            </p>

            <ul className="mt-4 flex flex-col gap-4">
              {standard.utkast.map((u) => (
                <li key={u.overskrift}>
                  <h3 className="text-[0.9375rem] font-medium text-blekk-dempet">
                    {u.overskrift}
                  </h3>
                  {/*
                    HJELPETEKSTEN ER IKKE SEKUNDÆR, SELV OM OVERSKRIFTEN ER.

                    Den lå som text-blekk-svak i første utkast, altså den
                    svakeste teksten på siden. Men det er spørsmålet her som
                    gjør forslaget brukbart — overskriften alene er bare enda
                    en tom plass. Det som skal leses svakt, er påstanden om
                    hva standarden blir, ikke instruksen om hvordan man
                    svarer.
                  */}
                  <p className="mt-0.5 max-w-[62ch] text-[0.875rem] leading-relaxed text-pretty text-blekk-dempet">
                    {u.hjelp}
                  </p>
                </li>
              ))}
            </ul>

            <p className="mt-5 max-w-[62ch] text-[0.8125rem] leading-relaxed text-pretty text-blekk-svak">
              Svar på ett spørsmål om gangen, og bytt gjerne ut overskriftene.
              De står her for å gi noe å si nei til, ikke for å bli værende.
              Teksten skrives i <code>src/content/standarder.ts</code>.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
