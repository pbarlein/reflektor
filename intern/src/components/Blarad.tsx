"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Sidelengs rad med blaknapper.
 *
 * ── HVORFOR KNAPPENE KOM 16.12.2026 ───────────────────────────────────────
 *
 * Raden hadde skjult rullefelt, og det er riktig: ti synlige rullefelt på
 * en side dominerer den. Men det etterlot ett brukstilfelle helt uten vei
 * videre, og det er antakelig det vanligste på en kontorskjerm:
 *
 *   - Touch: dra. Virker.
 *   - Styreflate: to fingre sidelengs. Virker.
 *   - Tastatur: `tabIndex` på sporet, så piltastene ruller. Virker.
 *   - MUS MED HJUL: hjulet ruller SIDEN, ikke raden. Ingenting virker.
 *
 * Masken i høyre kant sa at raden fortsatte. Den sa ikke hvordan man kom
 * dit, og for en musbruker fantes det ikke noe svar. En affordanse uten
 * handling er verre enn ingen affordanse.
 *
 * ── TILSTANDEN LESES AV RULLINGEN, DEN GJETTES IKKE ───────────────────────
 *
 * Knappene slås av i hver ende. Verdiene kommer fra `scrollLeft`,
 * `scrollWidth` og `clientWidth` på sporet selv — ikke fra en teller over
 * hvor mange ganger noen har trykket. Drar man raden med fingeren og så
 * trykker, skal knappen vite hvor raden faktisk står.
 *
 * Slingringsmonnet på én piksel er ikke slurv: `scrollLeft` er en
 * desimalverdi i alle nettlesere, og en rad som er rullet helt ut lander
 * ofte på 0,5 px fra enden. Uten monnet ville «neste» blitt stående aktiv
 * i enden av hver eneste rad.
 *
 * ── BEVEGELSEN ER NETTLESERENS EGEN ───────────────────────────────────────
 *
 * `scrollBy({ behavior: "smooth" })` og ikke en animasjonssløyfe.
 * Nettleseren kjører den utenfor hovedtråden, den respekterer
 * `prefers-reduced-motion` uten at vi spør, og den avbrytes riktig hvis
 * brukeren drar i raden mens den er i bevegelse.
 *
 * ── KNAPPENE ER `aria-hidden` ─────────────────────────────────────────────
 *
 * Sporet er allerede i tabrekkefølgen med piltastrulling, og det har navn
 * og rolle. To knapper til ville gitt tre stopp for samme handling, og den
 * som bruker tastatur har den beste av dem fra før.
 */
export function Blarad({
  etikett,
  children,
  className = "",
}: {
  /** Navnet på gruppen, for den som navigerer med hjelpemiddel. */
  etikett: string;
  children: React.ReactNode;
  /** Kun posisjonering. */
  className?: string;
}) {
  const sporet = useRef<HTMLDivElement>(null);
  const [kanVenstre, settKanVenstre] = useState(false);
  const [kanHoyre, settKanHoyre] = useState(false);

  const mål = useCallback(() => {
    const e = sporet.current;
    if (!e) return;
    settKanVenstre(e.scrollLeft > 1);
    settKanHoyre(e.scrollLeft + e.clientWidth < e.scrollWidth - 1);
  }, []);

  useEffect(() => {
    mål();
    /*
      RESIZEOBSERVER OG IKKE BARE `resize` PÅ WINDOW. Raden kan skifte
      bredde uten at vinduet gjør det — en sidespalte som åpnes, en font
      som laster ferdig. Da skal knappene oppdatere seg likevel.
    */
    const e = sporet.current;
    if (!e) return;
    const ro = new ResizeObserver(mål);
    ro.observe(e);
    return () => ro.disconnect();
  }, [mål]);

  function bla(retning: -1 | 1) {
    const e = sporet.current;
    if (!e) return;
    /*
      80 % AV SYNLIG BREDDE, ikke 100. Et helt skjermbilde om gangen
      etterlater ingen overlapp, og da mister man sammenhengen mellom det
      man så og det man ser. De siste tjue prosentene er ankeret.
    */
    e.scrollBy({ left: retning * e.clientWidth * 0.8, behavior: "smooth" });
  }

  return (
    <div className={className}>
      <div
        ref={sporet}
        onScroll={mål}
        tabIndex={0}
        role="group"
        aria-label={etikett}
        className="rad-spor rad-maske flex gap-3 overflow-x-auto pb-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-aksent sm:gap-4"
      >
        {children}
      </div>

      {/*
        KNAPPENE STÅR UNDER RADEN, IKKE OVER DEN SOM PILER I KANTEN.

        Piler lagt oppå bildene ville dekket motivet — og det er motivet
        som er hele poenget med raden. Under står de utenfor veien, og de
        er store nok til å treffes (36 px).

        Skjult under sm: på telefon drar man, og to knapper der ville vært
        to knapper ingen trenger.
      */}
      <div aria-hidden className="mt-3 hidden justify-end gap-2 sm:flex">
        <Knapp retning="venstre" av={!kanVenstre} onClick={() => bla(-1)} />
        <Knapp retning="høyre" av={!kanHoyre} onClick={() => bla(1)} />
      </div>
    </div>
  );
}

function Knapp({
  retning,
  av,
  onClick,
}: {
  retning: "venstre" | "høyre";
  av: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      /*
        `tabIndex={-1}` i tillegg til foreldrenes `aria-hidden`. Uten den
        ville knappen fortsatt vært et tabstopp — skjult for skjermleseren,
        men i veien for tastaturet. Det er den verste kombinasjonen: et
        stopp uten navn.
      */
      tabIndex={-1}
      disabled={av}
      onClick={onClick}
      className="flex size-9 items-center justify-center rounded-full border border-kant text-blekk-dempet transition-colors hover:border-kant-sterk hover:text-blekk disabled:opacity-35 disabled:hover:border-kant disabled:hover:text-blekk-dempet motion-reduce:transition-none"
    >
      <span className="text-[0.875rem] leading-none">
        {retning === "venstre" ? "←" : "→"}
      </span>
    </button>
  );
}
