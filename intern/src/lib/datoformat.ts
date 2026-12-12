/**
 * Datoer på norsk.
 *
 * ── HVORFOR DEN LIGGER HER OG IKKE I `maler.ts` ───────────────────────────
 *
 * Den var privat i maler.ts til 12.12.2026, da ukesnotatet trengte den
 * samme formateringen. Alternativet var å skrive den av, og to funksjoner
 * som formaterer datoer blir før eller siden uenige om månedsnavn eller
 * tidssone.
 *
 * `rapportformat.ts` hadde også en variant. Den forsvant med
 * rapportsenteret 10.12.2026, og dette er det som står igjen.
 */

/**
 * «mandag 8. desember 2026».
 *
 * Er verdien ikke en gyldig ISO-dato, sendes den videre urørt: feltet kan
 * være fylt ut for hånd, og da er brukerens ord bedre enn en tom streng.
 *
 * Klokka settes til 12 UTC før formateringen. Med midnatt ville en dato
 * blitt til dagen før i norsk tid halve året.
 */
export function norskDato(iso: string): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return iso;
  const d = new Date(`${iso}T12:00:00Z`);
  if (Number.isNaN(d.getTime())) return iso;
  return new Intl.DateTimeFormat("nb-NO", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(d);
}
