"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/lib/content";

function MonochromeEnterpriseBlueprint({ project }: { project: ProjectItem }) {
  const diagram = project.architectureDiagram;
  if (!diagram) return null;

  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#0B0B0B] p-6 sm:p-8 text-white">
      <div className="flex items-center justify-between border-b border-white/20 pb-3">
        <div>
          <p className="font-display text-base sm:text-lg font-semibold tracking-tight text-white">
            {diagram.title}
          </p>
          <p className="text-[11px] uppercase tracking-[0.16em] text-white/50">
            Suitmedia · Enterprise Architecture
          </p>
        </div>
        <span className="h-2.5 w-2.5 bg-white" />
      </div>

      <div className="my-5 grid grid-cols-2 gap-px bg-white/15 border border-white/15">
        {diagram.nodes.map((n) => (
          <div key={n.step} className="bg-[#090909] p-4">
            <span className="font-mono text-[10px] tracking-widest text-white/45">
              {n.step}
            </span>
            <p className="mt-1 text-sm font-semibold text-white">{n.label}</p>
            <p className="mt-0.5 text-[11px] text-white/55">{n.sub}</p>
          </div>
        ))}
      </div>

      <pre className="overflow-hidden border-l-2 border-white bg-white/[0.04] px-4 py-3 font-mono text-[10px] leading-relaxed text-white/80">
        {diagram.payloadPreview.split("\n").slice(0, 6).join("\n")}
      </pre>
    </div>
  );
}

export function WorksCollisionStage({
  onImpact,
}: {
  onImpact?: () => void;
}) {
  const flagships = PROJECTS.filter((p) => p.flagship);
  const archive = PROJECTS.filter((p) => !p.flagship);

  const [activeIdx, setActiveIdx] = useState(0);
  const [hoveredArchive, setHoveredArchive] = useState<string | null>(null);
  const activeProject = flagships[activeIdx];

  const handleSelect = (idx: number) => {
    if (idx === activeIdx) return;
    setActiveIdx(idx);
    onImpact?.();
  };

  return (
    <section
      id="works"
      className="relative z-10 px-6 sm:px-12 py-24 sm:py-32 text-white"
    >
      <div className="mx-auto max-w-[1360px]">
        {/* OPPOSING COLLISION HEADER */}
        <div className="works-collision-header mb-14 overflow-hidden border-b border-white/25 pb-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="flex flex-wrap items-baseline gap-x-5">
              <h2 className="works-collide-left font-display text-[clamp(2.8rem,7vw,6.2rem)] font-bold uppercase leading-[0.88] tracking-[-0.04em] text-white">
                Selected
              </h2>
              <span className="works-collide-right font-serif italic text-[clamp(2.8rem,7vw,6.2rem)] font-normal leading-[0.88] text-white/75">
                Works
              </span>
            </div>
            <p className="max-w-sm text-xs sm:text-sm uppercase tracking-[0.14em] text-white/60">
              Four flagship collisions &amp; five archive systems. Select any
              plate to fracture the stage.
            </p>
          </div>
        </div>

        {/* DUAL-HEMISPHERE INTERACTIVE COLLISION DECK (ZERO EXHAUSTING HORIZONTAL SCROLL!) */}
        <div className="grid grid-cols-1 border border-white/25 bg-[#090909]/85 backdrop-blur-md lg:grid-cols-12">
          {/* LEFT HEMISPHERE: SHARP INVERTING MONOLITH INDEX */}
          <div className="flex flex-col divide-y divide-white/20 lg:col-span-5 lg:border-r lg:border-white/25">
            {flagships.map((project, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={project.slug}
                  type="button"
                  onClick={() => handleSelect(idx)}
                  onMouseEnter={() => handleSelect(idx)}
                  className={`group relative flex flex-1 flex-col justify-between p-6 sm:p-7 text-left transition-colors duration-300 cursor-pointer ${
                    isActive
                      ? "bg-[#F6F6F6] text-[#090909]"
                      : "bg-transparent text-white hover:bg-white/[0.06]"
                  }`}
                >
                  {/* Impact seam bar on active */}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-y-0 left-0 w-1.5 transition-transform duration-300 origin-center ${
                      isActive ? "bg-[#090909] scale-y-100" : "bg-white scale-y-0"
                    }`}
                  />

                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-baseline gap-4">
                      <span
                        className={`font-mono text-xs tracking-widest ${
                          isActive ? "text-[#090909]/60" : "text-white/45"
                        }`}
                      >
                        {project.id}
                      </span>
                      <div>
                        <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight">
                          {project.title}
                        </h3>
                        <p
                          className={`mt-1 text-[11px] uppercase tracking-[0.14em] ${
                            isActive ? "text-[#090909]/65" : "text-white/50"
                          }`}
                        >
                          {project.clientOrContext} · {project.year}
                        </p>
                      </div>
                    </div>

                    <ArrowUpRight
                      className={`h-5 w-5 shrink-0 transition-transform duration-300 ${
                        isActive
                          ? "translate-x-0.5 -translate-y-0.5 text-[#090909]"
                          : "text-white/40 group-hover:text-white"
                      }`}
                    />
                  </div>

                  {/* Metrics strip appears cleanly on active */}
                  <div
                    className={`mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t pt-3.5 text-[11px] uppercase tracking-[0.12em] ${
                      isActive
                        ? "border-[#090909]/15 text-[#090909]/80"
                        : "border-white/10 text-white/45"
                    }`}
                  >
                    {project.metrics.slice(0, 3).map((m) => (
                      <span key={m.label} className="font-medium">
                        <strong className="font-bold">{m.value}</strong>{" "}
                        <span className="opacity-70">{m.label}</span>
                      </span>
                    ))}
                  </div>
                </button>
              );
            })}
          </div>

          {/* RIGHT HEMISPHERE: SHARP FRACTURE VIEWPORT */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <Link
              key={activeProject.slug}
              href={`/projects/${activeProject.slug}`}
              className="group relative block aspect-[16/10] w-full overflow-hidden border-b border-white/25 bg-[#050505]"
            >
              {activeProject.coverImage ? (
                <Image
                  src={activeProject.coverImage}
                  alt={activeProject.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 800px"
                  className="animate-fracture-enter object-cover object-top grayscale contrast-115 transition-all duration-700 ease-out group-hover:grayscale-0 group-hover:contrast-100 group-hover:scale-[1.03]"
                />
              ) : (
                <div className="animate-fracture-enter h-full w-full">
                  <MonochromeEnterpriseBlueprint project={activeProject} />
                </div>
              )}

              {activeProject.award && (
                <span className="absolute left-0 top-5 bg-[#F6F6F6] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#090909]">
                  {activeProject.award}
                </span>
              )}

              <span className="absolute bottom-4 right-4 bg-[#090909]/90 border border-white/30 px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-white opacity-90 transition-opacity group-hover:opacity-0">
                Hover for color · Click for case study
              </span>
            </Link>

            {/* ACTIVE PROJECT IMPACT DETAILS */}
            <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  {activeProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-white/25 px-2.5 py-1 text-[11px] uppercase tracking-[0.12em] text-white/80"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <p className="mt-4 text-sm sm:text-base leading-relaxed text-white/75">
                  {activeProject.summary}
                </p>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5">
                <div className="flex items-center gap-5">
                  {activeProject.link && activeProject.link !== "#" && (
                    <a
                      href={activeProject.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold uppercase tracking-[0.16em] text-white/75 underline underline-offset-4 hover:text-white"
                    >
                      Live Site ↗
                    </a>
                  )}
                  {activeProject.repo && activeProject.repo !== "#" && (
                    <a
                      href={activeProject.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold uppercase tracking-[0.16em] text-white/75 underline underline-offset-4 hover:text-white"
                    >
                      Repository ↗
                    </a>
                  )}
                </div>

                <Link
                  href={`/projects/${activeProject.slug}`}
                  className="inline-flex items-center gap-2 bg-[#F6F6F6] px-6 py-3 text-xs font-bold uppercase tracking-[0.16em] text-[#090909] transition-transform duration-300 hover:scale-[1.03]"
                >
                  <span>Open Case Study</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* AFTERSHOCK ARCHIVE — 5 SHARP POLARITY-INVERTING COLLISION STRIPS */}
        <div className="mt-16">
          <div className="mb-5 flex items-baseline justify-between border-b border-white/25 pb-3">
            <h3 className="font-display text-lg sm:text-xl font-bold uppercase tracking-[0.16em] text-white">
              Aftershock Archive
            </h3>
            <span className="font-mono text-xs uppercase tracking-widest text-white/50">
              05 — 09
            </span>
          </div>

          <div className="divide-y divide-white/20 border-b border-white/20">
            {archive.map((item) => {
              const isHovered = hoveredArchive === item.slug;
              return (
                <Link
                  key={item.slug}
                  href={`/projects/${item.slug}`}
                  onMouseEnter={() => setHoveredArchive(item.slug)}
                  onMouseLeave={() => setHoveredArchive(null)}
                  className="group relative flex flex-col justify-between gap-4 overflow-hidden px-4 py-5 transition-colors duration-300 sm:flex-row sm:items-center sm:px-6"
                >
                  {/* Center-outward White Collision Shutter on Hover */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 bg-[#F6F6F6] transition-transform duration-400 ease-out origin-center ${
                      isHovered ? "scale-x-100" : "scale-x-0"
                    }`}
                  />

                  <div className="relative z-10 flex items-baseline gap-5">
                    <span
                      className={`font-mono text-xs tracking-widest transition-colors ${
                        isHovered ? "text-[#090909]/55" : "text-white/45"
                      }`}
                    >
                      {item.id}
                    </span>
                    <div>
                      <p
                        className={`font-display text-lg sm:text-2xl font-semibold tracking-tight transition-colors ${
                          isHovered ? "text-[#090909]" : "text-white"
                        }`}
                      >
                        {item.title}
                      </p>
                      <p
                        className={`mt-0.5 text-xs uppercase tracking-[0.12em] transition-colors ${
                          isHovered ? "text-[#090909]/65" : "text-white/50"
                        }`}
                      >
                        {item.clientOrContext} · {item.category}
                      </p>
                    </div>
                  </div>

                  <div className="relative z-10 flex items-center gap-6">
                    {/* Sharp inline preview plate on desktop hover */}
                    {item.coverImage && (
                      <div
                        className={`hidden md:block relative h-14 w-24 overflow-hidden border transition-all duration-300 ${
                          isHovered
                            ? "border-[#090909]/30 opacity-100 scale-100"
                            : "border-white/20 opacity-0 scale-90"
                        }`}
                      >
                        <Image
                          src={item.coverImage}
                          alt={item.title}
                          fill
                          sizes="96px"
                          className="object-cover object-top"
                        />
                      </div>
                    )}

                    <div className="hidden lg:flex items-center gap-2">
                      {item.tags.slice(0, 3).map((t) => (
                        <span
                          key={t}
                          className={`border px-2 py-0.5 text-[10px] uppercase tracking-[0.12em] transition-colors ${
                            isHovered
                              ? "border-[#090909]/30 text-[#090909]"
                              : "border-white/20 text-white/60"
                          }`}
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <ArrowUpRight
                      className={`h-5 w-5 shrink-0 transition-all duration-300 ${
                        isHovered
                          ? "translate-x-1 -translate-y-1 text-[#090909]"
                          : "text-white/45"
                      }`}
                    />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
