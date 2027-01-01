import type { Metadata } from "next";

import { Tjenestelayout } from "@/components/tjeneste/Tjenestelayout";
import { annonsevideo } from "@/content/tjenester";
import { basisUrl } from "@/lib/miljo";

/**
 * /annonsevideo
 *
 * Bestilt av Pål 01.01.2027. Innholdet ligger i src/content/tjenester.ts,
 * layouten i src/components/tjeneste/Tjenestelayout.tsx — samme oppsett som
 * de sju andre tjenestesidene.
 *
 * Reglene for hva teksten her IKKE skal kunne leses som står i kommentaren
 * over `annonsevideo` i innholdsfila. Les dem før du endrer copyen.
 */
export const metadata: Metadata = {
  title: annonsevideo.tittel,
  description: annonsevideo.beskrivelse,
  alternates: { canonical: `${basisUrl()}/annonsevideo` },
};

export default function Annonsevideo() {
  return <Tjenestelayout side={annonsevideo} />;
}
