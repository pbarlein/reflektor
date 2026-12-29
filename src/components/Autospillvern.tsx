"use client";

import { useEffect } from "react";

/**
 * STARTER KLIPPET OVER FOLDEN NÅR NETTLESEREN NEKTER AUTOSPILL.
 *
 * Lagt til 29.12.2026, etter at Pål meldte at heroklippet ikke spilte av
 * seg selv på mobilen hans.
 *
 * Markupen var ikke feil. Den serverte HTML-en har `autoplay`, `muted` og
 * `playsinline`, som er nøyaktig det iOS krever, og de står der fortsatt.
 * Det som stopper avspillingen er innstillinger på telefonen, og de kan vi
 * ikke se og ikke overstyre:
 *
 *   LAVSTRØMMODUS på iPhone blokkerer alt autospill, uten noe varsel.
 *   LAVDATAMODUS gjør det samme.
 *   Android har tilsvarende i datasparing.
 *
 * Resultatet er at ruta blir stående som et stillbilde. Den ser ikke ødelagt
 * ut — plakaten er skarp og dekker hele flaten — men bevegelsen er borte, og
 * bevegelsen er halve poenget med å vise fram et selskap som lager film.
 *
 * DET VI KAN GJØRE er å prøve igjen i det øyeblikket brukeren rører skjermen.
 * Da foreligger det en brukerhandling, og `play()` slipper gjennom. Klippet
 * starter altså ved første berøring i stedet for aldri.
 *
 * HVORFOR IKKE RULLING: Safari regner ikke rulling som en brukerhandling, så
 * en lytter på `scroll` ville bare brent kall uten effekt.
 *
 * REDUSERT BEVEGELSE RESPEKTERES. Står telefonen på det, gjør vi ingenting —
 * da er stillbildet riktig oppførsel, og resten av siden behandler den
 * brukeren likt (se `useSpillNarSynlig`).
 *
 * Komponenten ligger i rotlayoutet fordi fire sider har et klipp over
 * folden: forsiden, /jobb, /om-oss og kundecasene. Den rendrer ingenting.
 */
export function Autospillvern() {
  useEffect(() => {
    const klipp = Array.from(
      document.querySelectorAll<HTMLVideoElement>("video[data-ivrig]"),
    );
    if (klipp.length === 0) return;

    try {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    } catch {
      /* matchMedia finnes ikke: fortsett som vanlig. */
    }

    const hendelser = ["pointerdown", "touchend", "keydown"] as const;
    let ryddet = false;

    function rydd() {
      if (ryddet) return;
      ryddet = true;
      for (const h of hendelser) window.removeEventListener(h, prov, true);
    }

    function prov() {
      const venter = klipp.filter((v) => v.paused);
      if (venter.length === 0) {
        rydd();
        return;
      }
      for (const v of venter) {
        const p = v.play();
        /*
          Eldre nettlesere returnerer ikke noe fra play(). Da vet vi ikke om
          det gikk, og lytterne blir stående til neste forsøk rydder dem.
        */
        if (p && typeof p.catch === "function") {
          p.then(() => {
            if (klipp.every((v) => !v.paused)) rydd();
          }).catch(() => {
            /* Nektet. Lytterne står, og vi prøver igjen ved neste berøring. */
          });
        }
      }
    }

    for (const h of hendelser)
      window.addEventListener(h, prov, { passive: true, capture: true });

    /*
      Ett forsøk med en gang. Spiller klippet allerede — det vanlige — rydder
      dette lytterne bort før brukeren rekker å ta på skjermen.
    */
    prov();

    return rydd;
  }, []);

  return null;
}
