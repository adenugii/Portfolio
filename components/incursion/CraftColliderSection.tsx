"use client";

import React, { useState } from "react";
import { DISCIPLINES } from "@/lib/content";

const MARQUEE_TOP = [
  "NEXT.JS",
  "REACT",
  "TYPESCRIPT",
  "GSAP SCROLLTRIGGER",
  "WEBGL SHADERS",
  "FRAMER MOTION",
  "TAILWIND CSS",
  "LENIS",
];

const MARQUEE_BOTTOM = [
  "NUXT.JS",
  "VUE.JS",
  "SITECORE JSS",
  "SERVER-DRIVEN UI",
  "KOTLIN",
  "JETPACK COMPOSE",
  "LEAFLET GEOJSON",
  "SOLIDITY",
];

export function CraftColliderSection({
  onImpact,
}: {
  onImpact?: () => void;
}) {
  const [invertedRow, setInvertedRow] = useState<number | null>(null);

  return (
    <section
      id="craft"
      className="relative z-10 py-16 sm:py-32 text-[#090909] overflow-hidden"
    >
      {/* COUNTER-SCROLLING TECTONIC SEAM (BLACK SCRAPING AGAINST WHITE) */}
      <div
        aria-hidden="true"
        className="mb-14 sm:mb-20 border-y border-[#090909] select-none"
      >
        <div className="overflow-hidden bg-[#090909] py-2.5 sm:py-3.5 text-[#F6F6F6]">
          <div className="animate-marquee-left flex w-max items-center gap-7 sm:gap-10 whitespace-nowrap font-display text-[11px] sm:text-sm font-bold uppercase tracking-[0.22em] sm:tracking-[0.26em]">
            {[...MARQUEE_TOP, ...MARQUEE_TOP].map((item, idx) => (
              <span key={`t-${idx}`} className="flex items-center gap-7 sm:gap-10">
                <span>{item}</span>
                <span className="h-1.5 w-1.5 rotate-45 bg-[#F6F6F6]" />
              </span>
            ))}
          </div>
        </div>

        <div className="overflow-hidden bg-[#F6F6F6]/90 py-2.5 sm:py-3.5 text-[#090909]">
          <div className="animate-marquee-right flex w-max items-center gap-7 sm:gap-10 whitespace-nowrap font-display text-[11px] sm:text-sm font-bold uppercase tracking-[0.22em] sm:tracking-[0.26em]">
            {[...MARQUEE_BOTTOM, ...MARQUEE_BOTTOM].map((item, idx) => (
              <span key={`b-${idx}`} className="flex items-center gap-7 sm:gap-10">
                <span>{item}</span>
                <span className="h-1.5 w-1.5 rotate-45 bg-[#090909]" />
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* SECTION HEADER */}
      <div className="mx-auto max-w-[1360px] px-4 sm:px-12">
        <div className="mb-10 sm:mb-14 flex flex-col justify-between gap-3 sm:gap-4 border-b border-[#090909]/25 pb-5 sm:pb-6 md:flex-row md:items-end">
          <h2 className="font-display text-[clamp(2.3rem,8.5vw,5.4rem)] font-bold uppercase leading-[0.9] tracking-[-0.04em]">
            Craft{" "}
            <span className="font-serif italic font-normal lowercase">
              &amp;
            </span>{" "}
            Stack
          </h2>
          <p className="max-w-sm text-[11px] sm:text-sm uppercase tracking-[0.14em] text-[#090909]/65">
            Three colliding disciplines. Tap any band to invert its polarity.
          </p>
        </div>

        {/* 3 BIPOLAR COLLIDING STRATA (ZERO ROUNDED GLASS BOXES!) */}
        <div className="craft-strata-wrapper space-y-6">
          {DISCIPLINES.map((discipline, idx) => {
            const isFlipped = invertedRow === idx;
            const fromLeft = idx % 2 === 0;

            return (
              <div
                key={discipline.number}
                onClick={() => {
                  setInvertedRow(isFlipped ? null : idx);
                  onImpact?.();
                }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setInvertedRow(isFlipped ? null : idx);
                    onImpact?.();
                  }
                }}
                className={`${
                  fromLeft ? "craft-collide-left" : "craft-collide-right"
                } group grid cursor-pointer grid-cols-1 border-2 border-[#090909] transition-all duration-400 lg:grid-cols-12`}
              >
                {/* LEFT MATTER SLAB (BLACK BY DEFAULT -> FLIPS WHITE ON CLICK) */}
                <div
                  className={`relative flex flex-col justify-between p-5 sm:p-10 transition-colors duration-400 lg:col-span-6 ${
                    isFlipped
                      ? "bg-[#F6F6F6]/95 text-[#090909]"
                      : "bg-[#090909] text-[#F6F6F6]"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <span
                      className={`font-mono text-xs uppercase tracking-[0.2em] ${
                        isFlipped ? "text-[#090909]/55" : "text-white/50"
                      }`}
                    >
                      STRATUM {discipline.number}
                    </span>
                    <span
                      className={`h-3 w-3 rotate-45 border transition-transform duration-500 group-hover:rotate-[135deg] ${
                        isFlipped
                          ? "border-[#090909] bg-[#090909]"
                          : "border-white bg-white"
                      }`}
                    />
                  </div>

                  <div className="mt-8">
                    <h3 className="font-display text-2xl sm:text-4xl font-bold leading-[1.05] tracking-[-0.03em]">
                      {discipline.title}
                    </h3>
                    <p
                      className={`mt-4 max-w-lg text-sm sm:text-base leading-relaxed ${
                        isFlipped ? "text-[#090909]/75" : "text-white/75"
                      }`}
                    >
                      {discipline.description}
                    </p>
                  </div>
                </div>

                {/* RIGHT MATTER SLAB (WHITE BY DEFAULT -> FLIPS BLACK ON CLICK) */}
                <div
                  className={`flex flex-col justify-between border-t-2 border-[#090909] p-5 sm:p-10 transition-colors duration-400 lg:col-span-6 lg:border-l-2 lg:border-t-0 ${
                    isFlipped
                      ? "bg-[#090909] text-[#F6F6F6]"
                      : "bg-[#F6F6F6]/92 text-[#090909]"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-mono text-[11px] uppercase tracking-[0.2em] ${
                        isFlipped ? "text-white/50" : "text-[#090909]/50"
                      }`}
                    >
                      ACTIVE ARSENAL
                    </span>
                    <span
                      className={`font-mono text-[11px] uppercase tracking-[0.16em] ${
                        isFlipped ? "text-white/60" : "text-[#090909]/60"
                      }`}
                    >
                      {discipline.stack.length} TOOLS
                    </span>
                  </div>

                  <div className="mt-5 sm:mt-7 grid grid-cols-2 gap-2 sm:gap-2.5 sm:grid-cols-3">
                    {discipline.stack.map((tech) => (
                      <div
                        key={tech}
                        className={`flex items-center justify-between border px-3 py-2.5 sm:px-3.5 sm:py-3 text-[11px] sm:text-xs font-bold uppercase tracking-[0.08em] sm:tracking-[0.1em] transition-all duration-300 ${
                          isFlipped
                            ? "border-white/25 bg-white/[0.04] text-white hover:bg-white hover:text-[#090909]"
                            : "border-[#090909]/25 bg-white/70 text-[#090909] hover:bg-[#090909] hover:text-white"
                        }`}
                      >
                        <span>{tech}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
