"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, X } from "lucide-react";
import { AWARDS, EXPERIENCE, GALLERY_ITEMS } from "@/lib/content";

export function StoryFaultLineSection() {
  const [activeExpIdx, setActiveExpIdx] = useState<number>(0);
  const [hoveredBlade, setHoveredBlade] = useState<number>(0);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  return (
    <section
      id="story"
      className="relative z-10 w-full overflow-x-clip px-4 sm:px-12 pb-20 sm:pb-28 pt-8 sm:pt-10 text-[#090909]"
    >
      <div className="mx-auto max-w-[1360px]">
        {/* FAULT LINE HEADER */}
        <div className="mb-10 sm:mb-16 grid grid-cols-1 gap-1 sm:gap-4 border-b border-[#090909]/25 pb-5 sm:pb-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <h2 className="font-display text-[clamp(2.2rem,8.5vw,4.8rem)] font-bold uppercase leading-[0.9] tracking-[-0.04em]">
              Experience
            </h2>
          </div>
          <div className="lg:col-span-6 lg:text-right">
            <h2 className="font-serif italic text-[clamp(2.2rem,8.5vw,4.8rem)] font-normal leading-[0.9] text-[#090909]/80">
              &amp; Recognition
            </h2>
          </div>
        </div>

        {/* CENTRAL IMPACT FAULT LINE: EXPERIENCE (LEFT) COLLIDES WITH RECOGNITION (RIGHT) */}
        <div className="convergence-grid relative">
          {/* Razor-sharp vertical fracture spine (desktop) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-[2px] -translate-x-1/2 bg-[#090909] lg:block"
          />

          <div className="space-y-10 lg:space-y-12">
            {EXPERIENCE.map((exp, idx) => {
              const award = AWARDS[idx];
              const isExpanded = activeExpIdx === idx;

              return (
                <div
                  key={exp.role}
                  className="relative grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-0"
                >
                  {/* Center Collision Diamond Node */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute left-1/2 top-1/2 z-20 hidden h-4 w-4 -translate-x-1/2 -translate-y-1/2 rotate-45 border-2 border-[#090909] bg-[#F6F6F6] lg:block"
                  />

                  {/* LEFT HEMISPHERE: EXPERIENCE (WHITE MATTER ANCHORED FLUSH TO FAULT LINE) */}
                  <div className="converge-left lg:col-span-6 lg:pr-10">
                    <div
                      onMouseEnter={() => setActiveExpIdx(idx)}
                      onClick={() => setActiveExpIdx(idx)}
                      className={`group relative h-full cursor-pointer border-2 border-[#090909] border-r-[6px] bg-[#F6F6F6]/94 p-5 sm:p-8 transition-all duration-300 ${
                        isExpanded ? "lg:shadow-[8px_8px_0_#090909]" : ""
                      }`}
                    >
                      <span className="mb-2 inline-block bg-[#090909] px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-[#F6F6F6] lg:hidden">
                        Experience
                      </span>
                      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#090909]/15 pb-3">
                        <span className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#090909]/60">
                          {exp.period}
                        </span>
                        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#090909]/50">
                          {exp.location}
                        </span>
                      </div>

                      <h3 className="mt-4 font-display text-xl sm:text-2xl font-bold tracking-tight text-[#090909]">
                        {exp.role}
                      </h3>
                      <p className="mt-1 text-xs sm:text-sm font-bold uppercase tracking-[0.12em] text-[#090909]/70">
                        {exp.organization}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-[#090909]/75">
                        {exp.summary}
                      </p>
                    </div>
                  </div>

                  {/* RIGHT HEMISPHERE: NATIONAL RECOGNITION (SOLID JET-BLACK MATTER COLLIDING IN) */}
                  {award && (
                    <div className="converge-right lg:col-span-6 lg:pl-10">
                      <Link
                        href={`/projects/${award.projectSlug}`}
                        className="group relative flex h-full flex-col justify-between border-2 border-[#090909] border-l-[6px] bg-[#090909] p-5 sm:p-8 text-[#F6F6F6] transition-all duration-300 hover:bg-[#F6F6F6] hover:text-[#090909]"
                      >
                        <div className="flex items-start justify-between gap-4">
                          <span className="font-mono text-xs uppercase tracking-[0.18em] opacity-60">
                            {award.year} · NATIONAL HONOR
                          </span>
                          <ArrowUpRight className="h-5 w-5 shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                        </div>

                        <div className="my-5">
                          <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
                            {award.honor}
                          </h3>
                          <p className="mt-1.5 text-xs sm:text-sm uppercase tracking-[0.12em] opacity-75">
                            {award.competition}
                          </p>
                        </div>

                        <div className="flex items-center justify-between border-t border-current/20 pt-3.5 text-xs font-semibold uppercase tracking-[0.14em]">
                          <span>Project: {award.projectTitle}</span>
                          <span className="opacity-70 group-hover:opacity-100">
                            Case Study →
                          </span>
                        </div>
                      </Link>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* FIELD PROOF — 6 EXPANDING MONOCHROME-TO-COLOR FRACTURE BLADES */}
        <div className="mt-20 sm:mt-28">
          <div className="mb-6 sm:mb-8 flex flex-col justify-between gap-2 sm:gap-3 border-b border-[#090909]/25 pb-4 sm:flex-row sm:items-end">
            <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-[-0.02em]">
              Field{" "}
              <span className="font-serif italic font-normal lowercase">
                proof
              </span>
            </h3>
            <p className="text-[11px] sm:text-xs uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#090909]/60">
              <span className="hidden lg:inline">
                Hover any fracture blade to expand &amp; ignite · Click to inspect
              </span>
              <span className="lg:hidden">Tap any plate to inspect full screen</span>
            </p>
          </div>

          {/* Desktop Accordion Fracture Blades */}
          <div className="hidden h-[420px] w-full gap-2 border-2 border-[#090909] bg-[#090909] p-2 lg:flex">
            {GALLERY_ITEMS.map((item, idx) => {
              const isOpen = hoveredBlade === idx;
              return (
                <button
                  key={item.src}
                  type="button"
                  onMouseEnter={() => setHoveredBlade(idx)}
                  onFocus={() => setHoveredBlade(idx)}
                  onClick={() => setLightboxIdx(idx)}
                  style={{ flex: isOpen ? 3.4 : 1 }}
                  className="group relative h-full overflow-hidden bg-[#141414] text-left transition-[flex] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer"
                >
                  <Image
                    src={item.src}
                    alt={item.caption}
                    fill
                    sizes="(max-width: 1280px) 40vw, 560px"
                    className={`object-cover transition-all duration-700 ${
                      isOpen
                        ? "grayscale-0 scale-100 contrast-100"
                        : "grayscale scale-105 contrast-125 brightness-75"
                    }`}
                  />

                  {/* Subtle dark gradient bottom bar */}
                  <div
                    className={`absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/55 to-transparent p-5 text-white transition-opacity duration-300 ${
                      isOpen ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/70">
                      0{idx + 1} · {item.tag}
                    </p>
                    <p className="mt-1 font-display text-base font-semibold leading-snug">
                      {item.caption}
                    </p>
                  </div>

                  {/* Vertical blade index when collapsed */}
                  <span
                    className={`absolute bottom-4 left-1/2 -translate-x-1/2 font-mono text-xs font-bold tracking-widest text-white transition-opacity duration-300 ${
                      isOpen ? "opacity-0" : "opacity-80"
                    }`}
                  >
                    0{idx + 1}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Mobile/Tablet Sharp Grid */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:hidden">
            {GALLERY_ITEMS.map((item, idx) => (
              <button
                key={item.src}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="group relative overflow-hidden border-2 border-[#090909] bg-[#090909] text-left cursor-pointer"
              >
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src={item.src}
                    alt={item.caption}
                    fill
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="object-cover grayscale transition-all duration-500 group-hover:grayscale-0"
                  />
                </div>
                <p className="p-3.5 text-xs font-medium text-white">
                  {item.caption}
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* SHARP MONOCHROME LIGHTBOX */}
      {lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxIdx(null)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/92 p-4 sm:p-10 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl border border-white/25 bg-[#090909] p-4 sm:p-6 text-white"
          >
            <div className="mb-4 flex items-center justify-between gap-4 border-b border-white/15 pb-3">
              <p className="text-xs sm:text-sm font-medium uppercase tracking-[0.12em]">
                {GALLERY_ITEMS[lightboxIdx].caption}
              </p>
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close lightbox"
                className="flex h-9 w-9 items-center justify-center border border-white/30 text-white transition-colors hover:bg-white hover:text-[#090909] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
              <Image
                src={GALLERY_ITEMS[lightboxIdx].src}
                alt={GALLERY_ITEMS[lightboxIdx].caption}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
