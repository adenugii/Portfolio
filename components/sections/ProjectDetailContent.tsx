"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Code2,
  Copy,
  Maximize2,
  X,
} from "lucide-react";
import {
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiFramer,
  SiHtml5,
  SiCss3,
  SiNodedotjs,
  SiFirebase,
  SiKotlin,
  SiJetpackcompose,
  SiSolidity,
  SiPostman,
  SiAndroid,
  SiGreensock,
  SiDocker,
  SiGit,
  SiLeaflet,
  SiExpress,
  SiMongodb,
  SiNuxtdotjs,
  SiVuedotjs,
} from "react-icons/si";
import { PROJECTS, type ProjectItem, type ProjectPlate } from "@/lib/content";
import { createInitialIncursionState } from "@/components/incursion/incursion-state";
import { IncursionSplashSmoke } from "@/components/incursion/IncursionSplashSmoke";
import { IncursionGalaxy } from "@/components/incursion/IncursionGalaxy";
import { IncursionNav } from "@/components/incursion/IncursionNav";

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

const ICON_MAP: Record<string, React.ElementType> = {
  SiNextdotjs,
  SiNuxtdotjs,
  SiVuedotjs,
  SiGreensock,
  SiTailwindcss,
  SiFramer,
  SiReact,
  SiTypescript,
  SiKotlin,
  SiJetpackcompose,
  SiAndroid,
  SiFirebase,
  SiSolidity,
  SiJavascript,
  SiHtml5,
  SiCss3,
  SiNodedotjs,
  SiPostman,
  SiDocker,
  SiGit,
  SiLeaflet,
  SiExpress,
  SiMongodb,
};

const CHAPTERS = [
  { id: "stage", num: "01", label: "Stage" },
  { id: "brief", num: "02", label: "Brief" },
  { id: "craft", num: "03", label: "Craft" },
  { id: "fault-line", num: "04", label: "Fault Line" },
  { id: "impact", num: "05", label: "Impact" },
];

export default function ProjectDetailContent({
  project,
}: {
  project: ProjectItem;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const lightZoneRef = useRef<HTMLDivElement>(null);
  const finaleRef = useRef<HTMLDivElement>(null);
  const progressLeftRef = useRef<HTMLDivElement>(null);
  const progressRightRef = useRef<HTMLDivElement>(null);

  const stateRef = useRef({
    ...createInitialIncursionState(),
    invert: 1,
    planetsStrength: 0,
    orbStrength: 0,
  });

  const [mounted, setMounted] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [monochromePreview, setMonochromePreview] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeArchNode, setActiveArchNode] = useState(0);
  const [copiedCode, setCopiedCode] = useState(false);
  const [activeChapter, setActiveChapter] = useState("stage");

  // Build normalized plate list from structured `plates` or fallback `images`
  const plates: ProjectPlate[] = useMemo(() => {
    if (project.detail.plates && project.detail.plates.length > 0) {
      return project.detail.plates;
    }
    return (project.detail.images || []).map((src, idx) => ({
      src,
      label: `Plate ${String(idx + 1).padStart(2, "0")}`,
      caption: `${project.title} — interface showcase frame ${idx + 1}.`,
    }));
  }, [project]);

  const plateCount = plates.length;
  const currentPlate = plates[activeImageIndex] || null;
  const archNodes = project.architectureDiagram?.nodes || [];
  const selectedArch = archNodes[activeArchNode] || null;

  const currentIdx = PROJECTS.findIndex((p) => p.slug === project.slug);
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];
  const formattedTotal = String(PROJECTS.length).padStart(2, "0");

  const triggerBurst = useCallback(() => {
    stateRef.current.burstNonce += 1;
  }, []);

  const handleNext = useCallback(() => {
    if (plateCount <= 1) return;
    setActiveImageIndex((prev) => (prev + 1) % plateCount);
    triggerBurst();
  }, [plateCount, triggerBurst]);

  const handlePrev = useCallback(() => {
    if (plateCount <= 1) return;
    setActiveImageIndex((prev) => (prev - 1 + plateCount) % plateCount);
    triggerBurst();
  }, [plateCount, triggerBurst]);

  const handleCopySpecimen = () => {
    if (!project.detail.codeSpecimen) return;
    navigator.clipboard.writeText(project.detail.codeSpecimen.snippet);
    setCopiedCode(true);
    triggerBurst();
    setTimeout(() => setCopiedCode(false), 2000);
  };

  useEffect(() => {
    setMounted(true);
  }, []);

  // Keyboard navigation for showcase plates & lightbox
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && lightboxOpen) {
        setLightboxOpen(false);
        return;
      }
      if (plateCount > 1 && (lightboxOpen || document.activeElement === document.body)) {
        if (e.key === "ArrowRight") handleNext();
        if (e.key === "ArrowLeft") handlePrev();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxOpen, plateCount, handleNext, handlePrev]);

  useEffect(() => {
    document.body.style.overflow = lightboxOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [lightboxOpen]);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Global scroll velocity + opposing collision reading progress bars
      ScrollTrigger.create({
        trigger: rootRef.current,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          stateRef.current.velocity = self.getVelocity();
          const p = self.progress;
          if (progressLeftRef.current) {
            progressLeftRef.current.style.transform = `scaleX(${p})`;
          }
          if (progressRightRef.current) {
            progressRightRef.current.style.transform = `scaleX(${p})`;
          }
        },
      });

      // Chapter tracking for desktop jump spine
      CHAPTERS.forEach((ch) => {
        const el = document.getElementById(ch.id);
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: "top 48%",
          end: "bottom 48%",
          onEnter: () => setActiveChapter(ch.id),
          onEnterBack: () => setActiveChapter(ch.id),
        });
      });

      // Flip Black World -> White World entering the Bipolar Collision Brief
      if (lightZoneRef.current) {
        ScrollTrigger.create({
          trigger: lightZoneRef.current,
          start: "top 72%",
          end: "top 22%",
          scrub: true,
          onUpdate: (self) => {
            stateRef.current.invert = 1 - self.progress;
          },
        });
      }

      // Flip White World -> Black World entering the Outcome & Next Incursion Finale
      if (finaleRef.current) {
        ScrollTrigger.create({
          trigger: finaleRef.current,
          start: "top 75%",
          end: "top 25%",
          scrub: true,
          onUpdate: (self) => {
            stateRef.current.invert = self.progress;
          },
        });
      }

      // Colliding Left/Right reveal slabs
      gsap.fromTo(
        ".detail-collide-left",
        { x: -64, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          stagger: 0.12,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".detail-bipolar-brief",
            start: "top 82%",
            toggleActions: "play none none reverse",
          },
        }
      );

      gsap.fromTo(
        ".detail-collide-right",
        { x: 64, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          stagger: 0.12,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".detail-bipolar-brief",
            start: "top 82%",
            toggleActions: "play none none reverse",
          },
        }
      );

      gsap.fromTo(
        ".fault-left",
        { x: -56, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          stagger: 0.12,
          duration: 0.78,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".detail-fault-line",
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );

      gsap.fromTo(
        ".fault-right",
        { x: 56, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          stagger: 0.12,
          duration: 0.78,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".detail-fault-line",
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const scrollToChapter = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div ref={rootRef} className="relative min-h-screen w-full overflow-x-clip">
      {/* LIVE INTERACTIVE SPLASH SMOKE & GALAXY BACKDROP */}
      <IncursionSplashSmoke stateRef={stateRef} />
      <IncursionGalaxy stateRef={stateRef} />

      {/* TOP OPPOSING COLLISION READING PROGRESS SEAM (MEETS AT CENTER AT 100%) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-[95] flex h-[2px] mix-blend-difference"
      >
        <div
          ref={progressLeftRef}
          style={{ transform: "scaleX(0)" }}
          className="h-full w-1/2 origin-left bg-white will-change-transform"
        />
        <div
          ref={progressRightRef}
          style={{ transform: "scaleX(0)" }}
          className="h-full w-1/2 origin-right bg-white will-change-transform"
        />
      </div>

      {/* UNIFIED TWIN-ORB INCURSION NAVIGATION */}
      <IncursionNav
        mode="detail"
        onTriggerBurst={triggerBurst}
        projectIndex={project.id}
        totalProjects={formattedTotal}
        nextProject={
          nextProject
            ? { title: nextProject.title, slug: nextProject.slug }
            : undefined
        }
      />

      {/* DESKTOP WHISPER-CLEAN QUICK CHAPTER SPINE */}
      <aside
        aria-label="Case study sections"
        className="pointer-events-auto fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-4 mix-blend-difference text-white 2xl:flex"
      >
        {CHAPTERS.map((ch) => {
          const isCurrent = activeChapter === ch.id;
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => scrollToChapter(ch.id)}
              className="group flex items-center gap-2.5 text-right cursor-pointer"
            >
              <span
                className={`font-mono text-[10px] uppercase tracking-[0.2em] transition-opacity ${
                  isCurrent
                    ? "opacity-100"
                    : "opacity-35 group-hover:opacity-90"
                }`}
              >
                {ch.num} {ch.label}
              </span>
              <span
                className={`h-2 w-2 rotate-45 border border-white transition-all duration-300 ${
                  isCurrent
                    ? "bg-white scale-110"
                    : "bg-transparent opacity-50 group-hover:opacity-100"
                }`}
              />
            </button>
          );
        })}
      </aside>

      {/* ================================================================
          ACT I (BLACK WORLD): COLLISION DOSSIER HERO & INTERACTIVE STAGE
         ================================================================ */}
      <section className="relative z-10 px-4 sm:px-12 pt-24 sm:pt-36 pb-16 sm:pb-24 text-white">
        <div className="mx-auto max-w-[1360px]">
          {/* Index, Platform & Award Seam */}
          <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4 border-b border-white/25 pb-4 sm:pb-5">
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <span className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.18em] sm:tracking-[0.2em] text-white/55">
                DOSSIER {project.id} / {formattedTotal}
              </span>
              <span className="h-1.5 w-1.5 rotate-45 bg-white" />
              <span className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.18em] text-white/75">
                {project.year}
              </span>
              <span className="h-1.5 w-1.5 rotate-45 bg-white/40" />
              <span className="border border-white/25 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-white/80">
                {project.platform === "mobile" ? "Native Android" : "Web Platform"}
              </span>
            </div>

            {project.award && (
              <span className="bg-[#F6F6F6] px-3 sm:px-4 py-1.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#090909]">
                {project.award}
              </span>
            )}
          </div>

          {/* Monumental Title & Overview */}
          <div className="mt-8 sm:mt-10 grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <h1 className="font-display text-[clamp(2.2rem,9vw,6.6rem)] font-black uppercase leading-[0.9] tracking-[-0.045em] text-white">
                {project.title}
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-sm sm:text-base leading-relaxed text-white/75">
                {project.detail.shortOverview}
              </p>
            </div>
          </div>

          {/* Sharp Architectural Metadata + Squad + Action Monolith Bar */}
          <div className="mt-10 sm:mt-12 grid grid-cols-2 border border-white/25 bg-[#090909]/92 lg:bg-[#090909]/85 lg:backdrop-blur-md sm:grid-cols-4 lg:grid-cols-12">
            <div className="border-b border-r border-white/20 p-4 sm:p-5 lg:col-span-2 lg:border-b-0">
              <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">
                Role
              </span>
              <span className="mt-1.5 block text-xs sm:text-sm font-semibold text-white">
                {project.role}
              </span>
            </div>
            <div className="border-b border-white/20 p-4 sm:p-5 sm:border-r lg:col-span-3 lg:border-b-0">
              <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">
                Squad &amp; Ownership
              </span>
              <span className="mt-1.5 block text-xs sm:text-sm font-semibold text-white">
                {project.teamContext}
              </span>
            </div>
            <div className="border-r border-white/20 p-4 sm:p-5 lg:col-span-2">
              <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">
                Timeline
              </span>
              <span className="mt-1.5 block text-xs sm:text-sm font-semibold text-white">
                {project.timeline}
              </span>
            </div>
            <div className="p-4 sm:p-5 lg:col-span-2 lg:border-r lg:border-white/20">
              <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">
                Category
              </span>
              <span className="mt-1.5 block text-xs sm:text-sm font-semibold text-white">
                {project.category}
              </span>
            </div>

            {/* Direct Action Buttons */}
            <div className="col-span-2 flex flex-wrap items-stretch border-t border-white/20 sm:col-span-4 lg:col-span-3 lg:border-t-0">
              {project.link && project.link !== "#" && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-1 items-center justify-center gap-1.5 bg-[#F6F6F6] px-4 py-4 text-xs font-bold uppercase tracking-[0.14em] text-[#090909] transition-colors hover:bg-white/85"
                >
                  <span>Live</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
              {project.repo && project.repo !== "#" && (
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-1 items-center justify-center gap-1.5 border-l border-white/20 px-4 py-4 text-xs font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#F6F6F6] hover:text-[#090909]"
                >
                  <span>Source</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
              {project.video && (
                <a
                  href={project.video}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-1 items-center justify-center gap-1.5 border-l border-white/20 px-4 py-4 text-xs font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#F6F6F6] hover:text-[#090909]"
                >
                  <span>Video</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
              {(!project.link || project.link === "#") &&
                (!project.repo || project.repo === "#") &&
                !project.video && (
                  <div className="flex flex-1 items-center justify-center px-4 py-4 font-mono text-[10px] uppercase tracking-[0.18em] text-white/50">
                    Enterprise NDA
                  </div>
                )}
            </div>
          </div>

          {/* KEY METRICS STRIP */}
          {project.metrics.length > 0 && (
            <div className="mt-4 grid grid-cols-1 gap-px bg-white/20 border border-white/20 sm:grid-cols-3">
              {project.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="flex items-baseline justify-between bg-[#090909]/90 px-5 sm:px-6 py-4"
                >
                  <span className="font-display text-xl sm:text-2xl font-bold text-white">
                    {metric.value}
                  </span>
                  <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] sm:tracking-[0.16em] text-white/55">
                    {metric.label}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* VISUAL STAGE (GALLERY + CAPTIONS + LIGHTBOX) OR INTERACTIVE NDA PIPELINE */}
          <div id="stage" className="mt-10 sm:mt-12 scroll-mt-24">
            {currentPlate ? (
              <div className="border-2 border-white/30 bg-[#090909]/92">
                {/* Stage Top Control Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/20 px-4 sm:px-5 py-3">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/55">
                      PLATE {String(activeImageIndex + 1).padStart(2, "0")} /{" "}
                      {String(plateCount).padStart(2, "0")}
                    </span>
                    <span className="hidden sm:inline h-1 w-1 rotate-45 bg-white/50" />
                    <span className="hidden sm:inline font-display text-xs font-semibold uppercase tracking-[0.12em] text-white">
                      {currentPlate.label}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setMonochromePreview((v) => !v)}
                      className="border border-white/30 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white transition-colors hover:bg-white hover:text-[#090909] cursor-pointer"
                    >
                      {monochromePreview ? "Monochrome" : "Full Color"}
                    </button>
                    <button
                      type="button"
                      onClick={() => setLightboxOpen(true)}
                      aria-label="Inspect screenshot fullscreen"
                      className="inline-flex items-center gap-1.5 border border-white/30 bg-white/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white transition-colors hover:bg-white hover:text-[#090909] cursor-pointer"
                    >
                      <Maximize2 className="h-3 w-3" />
                      <span className="hidden sm:inline">Inspect</span>
                    </button>
                  </div>
                </div>

                {/* Main Viewport — `object-contain` guarantees ZERO cropping of tall pages or phone slides! */}
                <div className="relative aspect-video w-full overflow-hidden bg-[#060606]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`${project.slug}-${activeImageIndex}`}
                      initial={{
                        clipPath: "polygon(0 0, 100% 0, 100% 0%, 0 12%)",
                        opacity: 0.6,
                      }}
                      animate={{
                        clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
                        opacity: 1,
                      }}
                      exit={{ opacity: 0.35 }}
                      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                      onClick={() => setLightboxOpen(true)}
                      className="relative h-full w-full cursor-zoom-in"
                    >
                      <Image
                        src={currentPlate.src}
                        alt={`${project.title} — ${currentPlate.label}`}
                        fill
                        priority
                        sizes="(max-width: 1280px) 100vw, 1360px"
                        className={`object-contain transition-all duration-500 ${
                          monochromePreview
                            ? "grayscale contrast-125"
                            : "grayscale-0 contrast-100"
                        }`}
                      />
                    </motion.div>
                  </AnimatePresence>

                  {plateCount > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={handlePrev}
                        aria-label="Previous plate"
                        className="absolute left-2.5 sm:left-4 top-1/2 z-10 -translate-y-1/2 flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center border border-white/40 bg-[#090909]/85 text-white transition-colors hover:bg-[#F6F6F6] hover:text-[#090909] cursor-pointer"
                      >
                        <ChevronLeft className="h-5 w-5" />
                      </button>
                      <button
                        type="button"
                        onClick={handleNext}
                        aria-label="Next plate"
                        className="absolute right-2.5 sm:right-4 top-1/2 z-10 -translate-y-1/2 flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center border border-white/40 bg-[#090909]/85 text-white transition-colors hover:bg-[#F6F6F6] hover:text-[#090909] cursor-pointer"
                      >
                        <ChevronRight className="h-5 w-5" />
                      </button>
                    </>
                  )}
                </div>

                {/* Technical Plate Caption Bar */}
                <div className="flex flex-col justify-between gap-2 border-t border-white/20 bg-[#0D0D0D] px-4 sm:px-6 py-4 sm:flex-row sm:items-center">
                  <div>
                    <p className="font-display text-sm sm:text-base font-bold text-white">
                      {currentPlate.label}
                    </p>
                    <p className="mt-0.5 text-xs sm:text-sm text-white/65">
                      {currentPlate.caption}
                    </p>
                  </div>
                  <span className="hidden md:inline shrink-0 font-mono text-[10px] uppercase tracking-[0.16em] text-white/40">
                    USE ← → KEYS · CLICK TO ZOOM
                  </span>
                </div>

                {/* Sharp Filmstrip Thumbnails */}
                {plateCount > 1 && (
                  <div
                    className={`grid gap-px border-t border-white/20 bg-white/20 ${
                      plateCount <= 3
                        ? "grid-cols-3"
                        : "grid-cols-3 sm:grid-cols-5 lg:grid-cols-6"
                    }`}
                  >
                    {plates.map((plate, idx) => (
                      <button
                        key={plate.src}
                        type="button"
                        onClick={() => {
                          setActiveImageIndex(idx);
                          triggerBurst();
                        }}
                        className={`group relative aspect-[16/9] overflow-hidden bg-black transition-all cursor-pointer ${
                          activeImageIndex === idx
                            ? "opacity-100 ring-2 ring-inset ring-white"
                            : "opacity-45 hover:opacity-85"
                        }`}
                      >
                        <Image
                          src={plate.src}
                          alt={plate.label}
                          fill
                          sizes="220px"
                          className="object-cover object-top grayscale group-hover:grayscale-0 transition-all"
                        />
                        <span className="absolute bottom-1 left-1.5 bg-[#090909]/85 px-1.5 py-0.5 font-mono text-[9px] text-white">
                          0{idx + 1}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ) : project.architectureDiagram ? (
              /* INTERACTIVE ENTERPRISE NDA PIPELINE INSPECTOR */
              <div className="border-2 border-white/30 bg-[#090909]/92 p-5 sm:p-10">
                <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-white/20 pb-5">
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/50">
                      INTERACTIVE SYSTEM ARCHITECTURE · CLICK ANY STAGE
                    </span>
                    <h2 className="mt-1.5 font-display text-2xl sm:text-4xl font-bold text-white">
                      {project.architectureDiagram.title}
                    </h2>
                  </div>
                  <span className="h-3 w-3 rotate-45 bg-white" />
                </div>

                <p className="mt-4 max-w-3xl text-sm sm:text-base text-white/70">
                  {project.architectureDiagram.subtitle}
                </p>

                {/* Clickable Pipeline Nodes */}
                <div className="mt-7 grid grid-cols-1 gap-px bg-white/25 border border-white/25 sm:grid-cols-2 lg:grid-cols-4">
                  {archNodes.map((node, idx) => {
                    const isSelected = idx === activeArchNode;
                    return (
                      <button
                        key={node.step}
                        type="button"
                        onClick={() => {
                          setActiveArchNode(idx);
                          triggerBurst();
                        }}
                        className={`group relative flex flex-col justify-between p-5 sm:p-6 text-left transition-colors duration-300 cursor-pointer ${
                          isSelected
                            ? "bg-[#F6F6F6] text-[#090909]"
                            : "bg-[#090909] text-white hover:bg-white/[0.08]"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span
                            className={`font-mono text-xs tracking-widest ${
                              isSelected ? "text-[#090909]/60" : "text-white/45"
                            }`}
                          >
                            STAGE {node.step}
                          </span>
                          <span
                            className={`h-2 w-2 rotate-45 ${
                              isSelected ? "bg-[#090909]" : "border border-white/40"
                            }`}
                          />
                        </div>
                        <div className="mt-4">
                          <h3 className="font-display text-lg font-bold">
                            {node.label}
                          </h3>
                          <p
                            className={`mt-1 text-xs leading-relaxed ${
                              isSelected ? "text-[#090909]/70" : "text-white/60"
                            }`}
                          >
                            {node.sub}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Live Stage Inspector Panel */}
                {selectedArch && (
                  <div className="mt-6 border border-white/25 bg-black/75">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/15 px-5 py-3.5">
                      <span className="font-mono text-xs uppercase tracking-[0.16em] text-white">
                        INSPECTING {selectedArch.step} · {selectedArch.label}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/45">
                        SANITIZED ENTERPRISE CONTRACT
                      </span>
                    </div>
                    <p className="border-b border-white/10 px-5 py-4 text-sm leading-relaxed text-white/75">
                      {selectedArch.detail}
                    </p>
                    <pre className="overflow-x-auto p-5 font-mono text-xs leading-relaxed text-white/90">
                      {selectedArch.snippet}
                    </pre>
                  </div>
                )}
              </div>
            ) : null}
          </div>
        </div>
      </section>

      {/* ================================================================
          ACT II (WHITE WORLD): BRIEF × OWNERSHIP × CODE SPECIMEN × FAULT LINE
         ================================================================ */}
      <div
        ref={lightZoneRef}
        className="relative z-10 px-4 sm:px-12 py-16 sm:py-32 text-[#090909]"
      >
        <div className="mx-auto max-w-[1360px] space-y-20 sm:space-y-28">
          {/* 1. BIPOLAR COLLISION BRIEF */}
          <div
            id="brief"
            className="detail-bipolar-brief scroll-mt-24 grid grid-cols-1 border-2 border-[#090909] lg:grid-cols-12"
          >
            <div className="detail-collide-left bg-[#090909] p-6 sm:p-12 text-[#F6F6F6] lg:col-span-6">
              <div className="flex items-center justify-between border-b border-white/20 pb-4">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-white/55">
                  01 · FRICTION
                </span>
                <span className="h-2.5 w-2.5 rotate-45 bg-white" />
              </div>
              <h2 className="mt-5 sm:mt-6 font-display text-2xl sm:text-4xl font-bold uppercase tracking-[-0.03em]">
                The Challenge
              </h2>
              <p className="mt-4 sm:mt-5 text-sm sm:text-base leading-relaxed text-white/80">
                {project.detail.problem}
              </p>
            </div>

            <div className="detail-collide-right border-t-2 border-[#090909] bg-[#F6F6F6]/94 p-6 sm:p-12 text-[#090909] lg:col-span-6 lg:border-l-2 lg:border-t-0">
              <div className="flex items-center justify-between border-b border-[#090909]/20 pb-4">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#090909]/55">
                  02 · RESOLUTION
                </span>
                <span className="h-2.5 w-2.5 rotate-45 border-2 border-[#090909]" />
              </div>
              <h2 className="mt-5 sm:mt-6 font-display text-2xl sm:text-4xl font-bold uppercase tracking-[-0.03em]">
                The Architecture
              </h2>
              <p className="mt-4 sm:mt-5 text-sm sm:text-base leading-relaxed text-[#090909]/80">
                {project.detail.solution}
              </p>
            </div>
          </div>

          {/* 2. MY OWNERSHIP × SYSTEM CAPABILITIES (REPLACES REPETITIVE 4-CARD GRID) */}
          <div className="grid grid-cols-1 border-2 border-[#090909] lg:grid-cols-12">
            {/* Left: Exact Personal Ownership */}
            <div className="flex flex-col justify-between bg-[#090909] p-6 sm:p-10 text-[#F6F6F6] lg:col-span-5">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/50">
                  {project.teamContext}
                </span>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold uppercase tracking-[-0.03em]">
                  My{" "}
                  <span className="font-serif italic font-normal lowercase">
                    ownership
                  </span>
                </h2>
              </div>

              <ul className="mt-7 space-y-4">
                {project.detail.ownership.map((item, idx) => (
                  <li
                    key={item}
                    className="flex gap-3.5 border-t border-white/15 pt-4 text-sm leading-relaxed text-white/85"
                  >
                    <span className="font-mono text-xs text-white/45 pt-0.5">
                      0{idx + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: Crisp Hairline Capabilities List */}
            <div className="flex flex-col justify-between border-t-2 border-[#090909] bg-[#F6F6F6]/94 p-6 sm:p-10 text-[#090909] lg:col-span-7 lg:border-l-2 lg:border-t-0">
              <div className="flex items-baseline justify-between border-b border-[#090909]/20 pb-4">
                <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-[-0.03em]">
                  System{" "}
                  <span className="font-serif italic font-normal lowercase">
                    capabilities
                  </span>
                </h2>
                <span className="font-mono text-xs uppercase tracking-widest text-[#090909]/50">
                  0{project.detail.features.length} DELIVERABLES
                </span>
              </div>

              <div className="mt-4 divide-y divide-[#090909]/15">
                {project.detail.features.map((feat, idx) => (
                  <div
                    key={feat}
                    className="group flex items-center justify-between gap-4 py-4 px-2 transition-colors duration-300 hover:bg-[#090909] hover:text-[#F6F6F6]"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="font-mono text-xs opacity-50">
                        0{idx + 1}
                      </span>
                      <p className="font-display text-base sm:text-xl font-bold tracking-tight">
                        {feat}
                      </p>
                    </div>
                    <span className="h-2 w-2 shrink-0 rotate-45 border border-current transition-transform group-hover:rotate-180" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 3. CORE ARSENAL × MONOCHROME ENGINEERING CODE SPECIMEN */}
          <div id="craft" className="scroll-mt-24">
            <div className="mb-8 flex flex-col justify-between gap-3 border-b border-[#090909]/25 pb-4 sm:flex-row sm:items-end">
              <h2 className="font-display text-2xl sm:text-4xl font-bold uppercase tracking-[-0.03em]">
                Core Arsenal{" "}
                <span className="font-serif italic font-normal lowercase">
                  &amp; specimen
                </span>
              </h2>
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#090909]/55">
                STACK RATIONALE + IMPLEMENTATION PATTERN
              </span>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
              {/* Left: Compact Architectural Tech Stack List */}
              <div className="divide-y divide-[#090909]/20 border-2 border-[#090909] bg-[#F6F6F6]/94 lg:col-span-5">
                {project.detail.techStack.map((tech) => {
                  const IconComponent = ICON_MAP[tech.icon] || Code2;
                  return (
                    <div
                      key={tech.name}
                      className="group flex items-start gap-4 p-5 sm:p-6 transition-colors duration-300 hover:bg-[#090909] hover:text-[#F6F6F6]"
                    >
                      <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center border border-current/30">
                        <IconComponent className="h-4 w-4" />
                      </div>
                      <div>
                        <h3 className="font-display text-base sm:text-lg font-bold">
                          {tech.name}
                        </h3>
                        <p className="mt-1 text-xs sm:text-sm leading-relaxed opacity-75">
                          {tech.purpose}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Right: Monochrome Engineering Code Specimen */}
              {project.detail.codeSpecimen && (
                <div className="flex flex-col justify-between border-2 border-[#090909] bg-[#090909] text-[#F6F6F6] lg:col-span-7">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/20 px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <span className="h-2 w-2 rotate-45 bg-white" />
                        <span className="font-mono text-xs text-white/90">
                          {project.detail.codeSpecimen.filename}
                        </span>
                        <span className="border border-white/25 px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-white/65">
                          {project.detail.codeSpecimen.language}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={handleCopySpecimen}
                        className="inline-flex items-center gap-1.5 border border-white/30 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-white transition-colors hover:bg-white hover:text-[#090909] cursor-pointer"
                      >
                        {copiedCode ? (
                          <>
                            <Check className="h-3 w-3" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>

                    <div className="border-b border-white/10 px-5 py-3">
                      <p className="font-display text-sm sm:text-base font-bold text-white">
                        {project.detail.codeSpecimen.title}
                      </p>
                    </div>

                    <pre className="overflow-x-auto p-5 font-mono text-[11px] sm:text-xs leading-relaxed text-white/90">
                      <code>{project.detail.codeSpecimen.snippet}</code>
                    </pre>
                  </div>

                  <div className="border-t border-white/20 bg-[#F6F6F6] px-5 py-4 text-[#090909]">
                    <p className="text-xs sm:text-sm leading-relaxed font-medium text-[#090909]/85">
                      <strong className="font-mono text-[10px] uppercase tracking-[0.16em] mr-2">
                        WHY IT MATTERS:
                      </strong>
                      {project.detail.codeSpecimen.explanation}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* 4. BALANCED EXECUTION PROCESS × KEY TRADE-OFFS FAULT LINE */}
          <div id="fault-line" className="detail-fault-line relative scroll-mt-24">
            <div className="mb-10 grid grid-cols-1 gap-2 sm:gap-4 border-b border-[#090909]/25 pb-4 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <h2 className="font-display text-2xl sm:text-4xl font-bold uppercase tracking-[-0.03em]">
                  Execution Process
                </h2>
              </div>
              <div className="lg:col-span-6 lg:text-right">
                <h2 className="font-serif italic text-2xl sm:text-4xl font-normal text-[#090909]/80">
                  &amp; Key Trade-offs
                </h2>
              </div>
            </div>

            <div className="relative grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-0">
              {/* Center Vertical Fault Spine */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-[2px] -translate-x-1/2 bg-[#090909] lg:block"
              />

              {/* Left: Process Steps */}
              <div className="space-y-5 lg:col-span-6 lg:pr-10">
                {project.detail.process.map((step, i) => (
                  <div
                    key={step.title}
                    className="fault-left border-2 border-[#090909] border-r-[6px] bg-[#F6F6F6]/95 p-5 sm:p-6"
                  >
                    <span className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#090909]/55">
                      PHASE 0{i + 1}
                    </span>
                    <h3 className="mt-2 font-display text-lg sm:text-xl font-bold text-[#090909]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#090909]/75">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>

              {/* Right: Solid Jet-Black Trade-off Monoliths */}
              <div className="space-y-5 lg:col-span-6 lg:pl-10">
                {project.detail.challenges.map((ch, idx) => (
                  <div
                    key={ch.title}
                    className="fault-right border-2 border-[#090909] border-l-[6px] bg-[#090909] p-5 sm:p-7 text-[#F6F6F6]"
                  >
                    <span className="font-mono text-xs uppercase tracking-[0.18em] text-white/50">
                      TRADE-OFF 0{idx + 1}
                    </span>
                    <h3 className="mt-2 font-display text-lg sm:text-2xl font-bold">
                      {ch.title}
                    </h3>
                    <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-white/75">
                      {ch.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ================================================================
          ACT III (BLACK WORLD): OUTCOME & NEXT CREATION COLLISION PORTAL
         ================================================================ */}
      <footer
        id="impact"
        ref={finaleRef}
        className="relative z-10 scroll-mt-24 px-4 sm:px-12 py-20 sm:py-36 text-white"
      >
        <div className="mx-auto max-w-[1360px]">
          <div className="border-y border-white/25 py-12 sm:py-16 text-center">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-white/50">
              MEASURED IMPACT
            </span>
            <blockquote className="mx-auto mt-5 sm:mt-6 max-w-4xl font-serif italic text-[clamp(1.45rem,5vw,3.4rem)] leading-[1.2] text-white">
              &ldquo;{project.detail.results}&rdquo;
            </blockquote>
          </div>

          {nextProject && (
            <div className="mt-12 sm:mt-16">
              <Link
                href={`/projects/${nextProject.slug}`}
                onClick={triggerBurst}
                className="group relative flex flex-col justify-between gap-6 overflow-hidden border-2 border-white bg-[#090909]/88 p-6 sm:p-12 transition-colors duration-400 sm:flex-row sm:items-end"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[#F6F6F6] origin-center scale-x-0 transition-transform duration-500 ease-out group-hover:scale-x-100"
                />

                <div className="relative z-10">
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-white/55 transition-colors group-hover:text-[#090909]/60">
                    NEXT INCURSION · {nextProject.id}
                  </span>
                  <h2 className="mt-3 font-display text-[clamp(2.2rem,6vw,5.2rem)] font-black uppercase leading-[0.92] tracking-[-0.04em] text-white transition-colors group-hover:text-[#090909]">
                    {nextProject.title}
                  </h2>
                  <p className="mt-2 text-xs uppercase tracking-[0.16em] text-white/60 transition-colors group-hover:text-[#090909]/70">
                    {nextProject.clientOrContext} · {nextProject.category}
                  </p>
                </div>

                <span className="relative z-10 inline-flex h-14 w-14 sm:h-16 sm:w-16 shrink-0 items-center justify-center border-2 border-white text-white transition-colors group-hover:border-[#090909] group-hover:bg-[#090909] group-hover:text-[#F6F6F6]">
                  <ArrowRight className="h-6 w-6 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </div>
          )}
        </div>
      </footer>

      {/* FULL-SCREEN PLATE LIGHTBOX (PORTALED TO BODY) */}
      {mounted &&
        currentPlate &&
        createPortal(
          <AnimatePresence>
            {lightboxOpen && (
              <motion.div
                key="plate-lightbox"
                role="dialog"
                aria-modal="true"
                aria-label={`${project.title} screenshot viewer`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                onClick={() => setLightboxOpen(false)}
                className="fixed inset-0 z-[120] flex items-center justify-center bg-black/94 p-3 sm:p-8 backdrop-blur-md"
              >
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="flex max-h-[92dvh] w-full max-w-6xl flex-col border-2 border-white/30 bg-[#090909] text-white"
                >
                  {/* Lightbox Header */}
                  <div className="flex items-center justify-between gap-4 border-b border-white/20 px-4 sm:px-6 py-3.5">
                    <div className="min-w-0">
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/50">
                        PLATE {String(activeImageIndex + 1).padStart(2, "0")} /{" "}
                        {String(plateCount).padStart(2, "0")}
                      </span>
                      <p className="truncate font-display text-sm sm:text-base font-bold text-white">
                        {currentPlate.label}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setLightboxOpen(false)}
                      aria-label="Close fullscreen viewer"
                      className="flex h-9 w-9 shrink-0 items-center justify-center border border-white/30 text-white transition-colors hover:bg-white hover:text-[#090909] cursor-pointer"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Lightbox Viewport */}
                  <div className="relative flex-1 min-h-[52dvh] sm:min-h-[65dvh] w-full bg-black">
                    <Image
                      src={currentPlate.src}
                      alt={currentPlate.label}
                      fill
                      sizes="95vw"
                      className="object-contain p-2 sm:p-4"
                    />
                    {plateCount > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={handlePrev}
                          aria-label="Previous plate"
                          className="absolute left-3 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center border border-white/35 bg-[#090909]/85 text-white hover:bg-white hover:text-[#090909] cursor-pointer"
                        >
                          <ChevronLeft className="h-5 w-5" />
                        </button>
                        <button
                          type="button"
                          onClick={handleNext}
                          aria-label="Next plate"
                          className="absolute right-3 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center border border-white/35 bg-[#090909]/85 text-white hover:bg-white hover:text-[#090909] cursor-pointer"
                        >
                          <ChevronRight className="h-5 w-5" />
                        </button>
                      </>
                    )}
                  </div>

                  {/* Lightbox Footer Caption */}
                  <div className="border-t border-white/20 px-4 sm:px-6 py-3.5 text-xs sm:text-sm text-white/75">
                    {currentPlate.caption}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
}
