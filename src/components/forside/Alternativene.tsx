import { Container } from "@/components/Container";
import { Merkelapp } from "@/components/Eyebrow";
import { forsidensAlternativer } from "@/content/faq";
import { SEKSJONSLUFT } from "./rytme";

/**
 * De fire innvendingene, rett under prisen. Lagt til 07.12.2026.
 *
 * HVORFOR HER. Clarity: av de ti spørsmålene nederst på forsiden er det
 * disse fire som åpnes mest — ansette selv, annonsere i stedet, er 30 000
 * mye, hva kan vi forvente. Alle fire er innvendinger mot å kjøpe, og de
 * oppstår i det prisen er lest. De sto 6,5 skjermer lenger ned på 390 px.
 *
 * DE ER FLYTTET, IKKE KOPIERT. Seksjonen nederst viser nå de seks egne —
 * se Faq.tsx. Ingen av de ti står to steder på siden, og FAQPage-
 * markeringen er uberørt: den har alltid vært de seks egne, fordi disse
 * fire er merket opp på /faq. Google forbyr det samme spørsmålet som
 * FAQPage-entitet på to URL-er.
 *
 * OVERSKRIFTEN ER IKKE EN H2, og det er et krav i bestillingen, ikke en
 * smakssak. Forsiden har allerede én H2 per seksjon; en til her ville
 * delt prisseksjonens argument i to for en skjermleser og for en
 * språkmodell som leser overskriftsnivåene. Merkelappen er en <p>, og
 * spørsmålene står i <summary> — de har aldri vært overskrifter.
 *
 * <details> OG INGEN JAVASCRIPT, samme begrunnelse som i FAQ-seksjonen:
 * svarene står i DOM-en også når de er lukket, så de leses av dem som
 * ikke klikker. `name` gjør trekkspillet eksklusivt, og det er et eget
 * navn — ellers ville et åpent svar her lukket et åpent svar nederst.
 */
export function Alternativene() {
  return (
    <section className={SEKSJONSLUFT}>
      <Container>
        <div className="grid gap-x-10 gap-y-6 lg:grid-cols-[9rem_1fr]">
          <Merkelapp className="lg:pt-3">Før du bestemmer dere</Merkelapp>

          <div className="max-w-2xl border-t border-kant">
            {forsidensAlternativer.map((p) => (
              <details
                key={p.sporsmal}
                name="forside-alternativer"
                className="faq-rad group border-b border-kant"
              >
                <summary className="flex cursor-pointer list-none items-start gap-5 py-5 text-[1.0625rem] leading-snug font-medium [&::-webkit-details-marker]:hidden">
                  <span className="flex-1 text-pretty">{p.sporsmal}</span>
                  {/* Samme pluss som blir minus som i FAQ-seksjonen. */}
                  <span
                    aria-hidden
                    className="relative mt-2 block size-3 shrink-0 text-blekk-dempet"
                  >
                    <span className="absolute top-1/2 left-0 h-px w-3 -translate-y-1/2 bg-current" />
                    <span className="absolute top-0 left-1/2 h-3 w-px -translate-x-1/2 bg-current transition-transform duration-200 group-open:scale-y-0 motion-reduce:transition-none" />
                  </span>
                </summary>
                <div className="pr-8 pb-6">
                  {p.svar.split("\n\n").map((avsnitt, i) => (
                    <p
                      key={i}
                      className="mt-3 leading-relaxed text-pretty text-blekk-dempet first:mt-0"
                    >
                      {avsnitt}
                    </p>
                  ))}
                </div>
              </details>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
