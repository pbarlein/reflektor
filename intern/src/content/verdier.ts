/**
 * Verdiene, som én setning.
 *
 * ── BESTILT SOM TRE PUNKTER, GJORT OM TIL EN SETNING 16.12.2026 ───────────
 *
 * Opprinnelig bestilling 11.12.2026 var tre like elementer, og begrunnelsen
 * her sa at løpende tekst leses som en tagline mens tre punkter kan leses
 * hver for seg.
 *
 * Bestilt om 16.12.2026, ordrett: «Gjør om punktene med verdiene våre til en
 * setning: Vi er alltid proaktive, godt forberedt og entusiastiske!»
 *
 * Den gamle begrunnelsen var ikke gal, men den var et designargument, og
 * dette er en eierbeslutning om hvordan huset snakker om seg selv. «Vi er»
 * gjør det til noe vi sier om oss selv, ikke tre ord på en plakat.
 *
 * ── GRAMMATIKKEN ER RETTET, OG DET VAR BESTILT ────────────────────────────
 *
 * Bestillingen ba om at setningen gjøres «gramatisk korrekt og forbedret om
 * det trengs». Én ting trengtes:
 *
 *   «godt forberedt»  →  «godt forberedte»
 *
 * Predikative adjektiv bøyes i tall etter subjektet. Subjektet er «vi», så
 * alle tre skal stå i flertall: proaktive, forberedte, entusiastiske. Med
 * «godt forberedt» sto det ene leddet i entall mellom to i flertall, og det
 * er den typen feil man hører før man ser den.
 *
 * «Alltid» er flyttet fram foran alle tre, slik bestillingen skrev den. Før
 * hang den bare på «entusiastisk». Nå gjelder den hele setningen, og det er
 * en sterkere påstand — som er poenget.
 *
 * Utropstegnet står fordi det ble bestilt slik. Det er husets eget tonefall
 * i en setning huset sier om seg selv, og det er ikke det samme som
 * selgende språk rettet utover.
 *
 * ── DEN ANDRE FOREKOMSTEN STÅR MED VILJE I ENTALL ─────────────────────────
 *
 * Samme tre ord står i `rubrikker/kunde.ts`, i sitatet «Ved å alltid være
 * proaktiv, godt forberedt og entusiastisk.», tilskrevet Pål. Det er IKKE
 * en utdatert kopi av denne setningen, og det skal ikke rettes til flertall:
 *
 *   1. Det er et sitat med kildeangivelse. Sitater omskrives ikke.
 *   2. Entall er riktig der. «Ved å være» har ikke «vi» som subjekt, det har
 *      en underforstått enkeltperson — den som leser. Flertall ville vært
 *      feil i akkurat den setningen.
 *
 * Rubrikken «Godt forberedt til kundemøte» siterer på samme måte verdien i
 * grunnform. Begge deler er bevisst, så ingen bruker tid på å «rette» dem.
 */
export const VERDISETNINGEN =
  "Vi er alltid proaktive, godt forberedte og entusiastiske!";

/**
 * De tre ordene som skal løftes visuelt inne i setningen.
 *
 * De står her og ikke i komponenten fordi de er innhold: endres setningen,
 * skal det være åpenbart i samme fil hvilke ord som bærer den. Komponenten
 * deler setningen på disse og setter dem i en annen vekt — se Verdiene.tsx.
 *
 * `tests/verdier.test.ts` krever at hvert av ordene faktisk finnes i
 * setningen. Uten den testen ville en omskriving gjort uthevingen til
 * stille ingenting: setningen ville sett riktig ut, bare helt flat.
 */
export const VERDIORDENE: readonly string[] = [
  "proaktive",
  "godt forberedte",
  "entusiastiske",
];
