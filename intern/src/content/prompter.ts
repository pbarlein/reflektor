/**
 * Promptene: det du limer inn i Claude.
 *
 * ── FORMEN ER KOPIER-OG-LIM, IKKE LESESTOFF ───────────────────────────────
 *
 * Derfor `prompt` som egen streng og ikke som del av en beskrivelse. Den
 * skal kunne kopieres i sin helhet uten at noen må klippe bort en
 * innledning først.
 *
 * Klammer som [KUNDE] er med vilje synlige. En prompt som later som den er
 * ferdig utfylt, blir sendt med feil kundenavn i.
 *
 * ── `godkjent` ER SAMME MEKANISME SOM RUBRIKKENE ──────────────────────────
 *
 * En prompt som ikke er prøvd på ekte arbeid, er et forslag. Den vises, men
 * den er merket, slik at ingen tror den er husets standard før Magne har
 * sagt at den er det.
 */
export type Prompt = {
  slug: string;
  /** Situasjonen den hører til. Står som merkelapp over tittelen. */
  naar: string;
  tittel: string;
  prompt: string;
  /** Hva du sitter igjen med. Konkret. */
  ut: string;
  godkjent: boolean;
};

/**
 * Førsteutkast, alle umerket som godkjent.
 *
 * De er skrevet som forslag til Magne, ikke som husets standard. Fire er
 * nok til å vise formen; flere uten at noen har prøvd dem er bare mer
 * tekst å rydde opp i.
 */
export const PROMPTER: readonly Prompt[] = [
  {
    slug: "bildetekster",
    naar: "Etter en produksjonsdag",
    tittel: "Bildetekster til åtte videoer",
    prompt:
      "Her er åtte videoer fra en produksjonsdag hos [KUNDE]. For hver: skriv en bildetekst på norsk, maks to setninger, uten emojier og uten spørsmål til slutt. Først setningen som får folk til å stoppe. Ingen priser.",
    ut: "Åtte bildetekster, klare til Plann",
    godkjent: false,
  },
  {
    slug: "svar-om-resultater",
    naar: "Kunden spør «virker det?»",
    tittel: "Svar på spørsmål om resultater",
    prompt:
      "Kunden spør hva de får igjen for abonnementet. Her er tallene for de siste tre månedene: [TALL]. Skriv et svar på fem–seks setninger som er ærlig om hva tallene viser og ikke viser, og som foreslår én ting vi endrer neste måned.",
    ut: "Et svar du kan sende etter én gjennomlesing",
    godkjent: false,
  },
  {
    slug: "konkurrentsjekk",
    naar: "Før kundemøtet",
    tittel: "Hva har konkurrentene gjort",
    prompt:
      "Se på [KONKURRENT 1] og [KONKURRENT 2] på Instagram siste 90 dager. Hva publiserer de som vi ikke gjør, og hva har flest visninger? Tre punkter, ingen floskler.",
    ut: "Tre punkter å ta med inn i møtet",
    godkjent: false,
  },
  {
    slug: "ideer-fra-det-som-virker",
    naar: "Når planen skal fylles",
    tittel: "Idéer ut fra det som allerede virker",
    prompt:
      "Her er de ti postene som gikk best for [KUNDE] i år: [LISTE]. Foreslå seks nye videoidéer som bygger på det som gikk, ikke på det vi liker best selv. Én setning per idé.",
    ut: "Seks idéer til publiseringsplanen",
    godkjent: false,
  },
];
