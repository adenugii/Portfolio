"use client";

import React, { useCallback, useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { createInitialIncursionState } from "@/components/incursion/incursion-state";
import { IncursionSplashSmoke } from "@/components/incursion/IncursionSplashSmoke";
import { IncursionGalaxy } from "@/components/incursion/IncursionGalaxy";
import { MonochromeOrb } from "@/components/incursion/MonochromeOrb";
import { IncursionNav } from "@/components/incursion/IncursionNav";

export function NotFoundIncursion() {
  const stateRef = useRef({
    ...createInitialIncursionState(),
    invert: 1,
    planetsStrength: 0,
    orbStrength: 0.92,
  });

  const triggerBurst = useCallback(() => {
    stateRef.current.burstNonce += 1;
  }, []);

  return (
    <div className="relative flex min-h-[100dvh] w-full flex-col justify-between overflow-x-clip text-white">
      {/* LIVE INTERACTIVE BLACK WORLD ENGINE */}
      <IncursionSplashSmoke stateRef={stateRef} />
      <IncursionGalaxy stateRef={stateRef} />
      <MonochromeOrb stateRef={stateRef} />

      <IncursionNav mode="detail" onTriggerBurst={triggerBurst} />

      <div />

      <main className="relative z-10 mx-auto flex w-full max-w-[960px] flex-col items-center px-5 py-24 text-center">
        <span className="border border-white/25 bg-[#090909]/80 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.24em] text-white/75">
          SIGNAL LOST · COORDINATE UNMAPPED
        </span>

        <h1 className="mt-6 font-display text-[clamp(5rem,20vw,12rem)] font-black leading-[0.82] tracking-[-0.06em] text-white select-none">
          404
        </h1>

        <p className="mt-4 font-serif italic text-[clamp(1.6rem,4.5vw,3rem)] font-normal leading-tight text-white/90">
          Reality fractured.
        </p>

        <p className="mt-3 max-w-md text-xs sm:text-sm uppercase tracking-[0.16em] text-white/60">
          The page you are looking for does not exist in this timeline.
        </p>

        {/* SHARP SPLIT-POLARITY RECOVERY BAR */}
        <div className="mt-10 grid w-full max-w-lg grid-cols-1 border-2 border-white bg-[#090909]/90 sm:grid-cols-2">
          <Link
            href="/"
            onClick={triggerBurst}
            className="group flex items-center justify-between gap-3 bg-[#F6F6F6] px-6 py-4 text-xs font-bold uppercase tracking-[0.18em] text-[#090909] transition-colors hover:bg-[#090909] hover:text-[#F6F6F6]"
          >
            <span>Return to Origin</span>
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
          <Link
            href="/#works"
            onClick={triggerBurst}
            className="group flex items-center justify-between gap-3 border-t-2 border-white px-6 py-4 text-xs font-bold uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#F6F6F6] hover:text-[#090909] sm:border-l-2 sm:border-t-0"
          >
            <span>Selected Works</span>
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </main>

      <footer className="relative z-10 mx-auto flex w-full max-w-[1360px] items-center justify-between border-t border-white/15 px-5 py-6 font-mono text-[10px] uppercase tracking-[0.2em] text-white/50 sm:px-12">
        <span>ADE NUGROHO</span>
        <span>PRESS CTRL+K TO NAVIGATE</span>
      </footer>
    </div>
  );
}
