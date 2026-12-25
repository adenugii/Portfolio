"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Code2,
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
import { PROJECTS, type ProjectItem } from "@/lib/content";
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

export default function ProjectDetailContent({
  project,
}: {
  project: ProjectItem;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const lightZoneRef = useRef<HTMLDivElement>(null);
  const finaleRef = useRef<HTMLDivElement>(null);

  // Start Detail Page inside the Black World (white interactive smoke & stars),
  // flip to White World across the Collision Brief + Fault Line, then back to Black World for the Finale!
  const stateRef = useRef({
    ...createInitialIncursionState(),
    invert: 1,
    planetsStrength: 0,
    orbStrength: 0,
  });

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [monochromePreview, setMonochromePreview] = useState(false);

  const images = project.detail.images || [];
  const imageCount = images.length;
  const currentImage = images[activeImageIndex] || null;

  const currentIdx = PROJECTS.findIndex((p) => p.slug === project.slug);
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];
  const formattedTotal = String(PROJECTS.length).padStart(2, "0");

  const triggerBurst = useCallback(() => {
    stateRef.current.burstNonce += 1;
  }, []);

  const handleNext = () => {
    setActiveImageIndex((prev) => (prev + 1) % imageCount);
    triggerBurst();
  };

  const handlePrev = () => {
    setActiveImageIndex((prev) => (prev - 1 + imageCount) % imageCount);
    triggerBurst();
  };

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: rootRef.current,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          stateRef.current.velocity = self.getVelocity();
        },
      });

      // Flip Black World -> White World entering the Bipolar Collision Brief & Fault Line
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
        { x: -72, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          stagger: 0.12,
          duration: 0.85,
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
        { x: 72, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          stagger: 0.12,
          duration: 0.85,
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
        { x: -64, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          stagger: 0.12,
          duration: 0.8,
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
        { x: 64, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          stagger: 0.12,
          duration: 0.8,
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

  return (
    <div ref={rootRef} className="relative min-h-screen w-full overflow-x-clip">
      {/* LIVE INTERACTIVE SPLASH SMOKE & GALAXY BACKDROP */}
      <IncursionSplashSmoke stateRef={stateRef} />
      <IncursionGalaxy stateRef={stateRef} />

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

      {/* ================================================================
          ACT I (BLACK WORLD): COLLISION DOSSIER HERO & FRACTURE VIEWPORT
         ================================================================ */}
      <section className="relative z-10 px-4 sm:px-12 pt-24 sm:pt-36 pb-16 sm:pb-20 text-white">
        <div className="mx-auto max-w-[1360px]">
          {/* Index & Award Seam */}
          <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4 border-b border-white/25 pb-4 sm:pb-5">
            <div className="flex items-center gap-3 sm:gap-4">
              <span className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.18em] sm:tracking-[0.2em] text-white/55">
                DOSSIER {project.id} / {formattedTotal}
              </span>
              <span className="h-1.5 w-1.5 rotate-45 bg-white" />
              <span className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.18em] text-white/75">
                {project.year}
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
              <h1 className="font-display text-[clamp(2.2rem,9.5vw,6.8rem)] font-black uppercase leading-[0.9] tracking-[-0.045em] text-white">
                {project.title}
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-sm sm:text-base leading-relaxed text-white/75">
                {project.detail.shortOverview}
              </p>
            </div>
          </div>

          {/* Sharp Architectural Metadata + Action Monolith Bar */}
          <div className="mt-10 sm:mt-12 grid grid-cols-2 border border-white/25 bg-[#090909]/92 lg:bg-[#090909]/85 lg:backdrop-blur-md sm:grid-cols-4 lg:grid-cols-12">
            <div className="border-b border-r border-white/20 p-4 sm:p-5 lg:col-span-2 lg:border-b-0">
              <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">
                Role
              </span>
              <span className="mt-1.5 block text-xs sm:text-sm font-semibold text-white">
                {project.role}
              </span>
            </div>
            <div className="border-b border-white/20 p-4 sm:p-5 sm:border-r lg:col-span-2 lg:border-b-0">
              <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">
                Context
              </span>
              <span className="mt-1.5 block text-xs sm:text-sm font-semibold text-white">
                {project.clientOrContext}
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
            <div className="col-span-2 flex flex-wrap items-stretch border-t border-white/20 sm:col-span-4 lg:col-span-4 lg:border-t-0">
              {project.link && project.link !== "#" && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-1 items-center justify-center gap-2 bg-[#F6F6F6] px-5 py-4 text-xs font-bold uppercase tracking-[0.16em] text-[#090909] transition-colors hover:bg-white/85"
                >
                  <span>Live Site</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
              {project.repo && project.repo !== "#" && (
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-1 items-center justify-center gap-2 border-l border-white/20 px-5 py-4 text-xs font-bold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#F6F6F6] hover:text-[#090909]"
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
                  className="flex flex-1 items-center justify-center gap-2 border-l border-white/20 px-5 py-4 text-xs font-bold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#F6F6F6] hover:text-[#090909]"
                >
                  <span>Video</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>

          {/* KEY METRICS STRIP */}
          {project.metrics.length > 0 && (
            <div className="mt-4 grid grid-cols-1 gap-px bg-white/20 border border-white/20 sm:grid-cols-3">
              {project.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="flex items-baseline justify-between bg-[#090909]/90 px-6 py-4"
                >
                  <span className="font-display text-xl sm:text-2xl font-bold text-white">
                    {metric.value}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/55">
                    {metric.label}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* FRACTURE VISUAL SHOWCASE OR ENTERPRISE ARCHITECTURE BLUEPRINT */}
          <div className="mt-12">
            {currentImage ? (
              <div className="border-2 border-white/30 bg-[#090909]/90">
                {/* Stage Top Control Bar */}
                <div className="flex items-center justify-between border-b border-white/20 px-5 py-3">
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/60">
                    PLATE {String(activeImageIndex + 1).padStart(2, "0")} /{" "}
                    {String(imageCount).padStart(2, "0")}
                  </span>
                  <button
                    type="button"
                    onClick={() => setMonochromePreview((v) => !v)}
                    className="border border-white/30 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-white transition-colors hover:bg-white hover:text-[#090909] cursor-pointer"
                  >
                    {monochromePreview ? "Mode: Monochrome" : "Mode: Full Color"}
                  </button>
                </div>

                {/* Main Viewport */}
                <div className="relative aspect-video w-full overflow-hidden bg-black">
                  <Image
                    key={`${project.slug}-${activeImageIndex}`}
                    src={currentImage}
                    alt={`${project.title} frame ${activeImageIndex + 1}`}
                    fill
                    priority
                    sizes="100vw"
                    className={`object-cover object-top transition-all duration-500 ${
                      monochromePreview
                        ? "grayscale contrast-125"
                        : "grayscale-0 contrast-100"
                    }`}
                  />

                  {imageCount > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={handlePrev}
                        aria-label="Previous plate"
                        className="absolute left-2.5 sm:left-4 top-1/2 -translate-y-1/2 flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center border border-white/40 bg-[#090909]/85 text-white transition-colors hover:bg-[#F6F6F6] hover:text-[#090909] cursor-pointer"
                      >
                        <ChevronLeft className="h-5 w-5" />
                      </button>
                      <button
                        type="button"
                        onClick={handleNext}
                        aria-label="Next plate"
                        className="absolute right-2.5 sm:right-4 top-1/2 -translate-y-1/2 flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center border border-white/40 bg-[#090909]/85 text-white transition-colors hover:bg-[#F6F6F6] hover:text-[#090909] cursor-pointer"
                      >
                        <ChevronRight className="h-5 w-5" />
                      </button>
                    </>
                  )}
                </div>

                {/* Sharp Filmstrip Thumbnails */}
                {imageCount > 1 && (
                  <div className="grid grid-cols-3 gap-px border-t border-white/20 bg-white/20 sm:grid-cols-6">
                    {images.map((img, idx) => (
                      <button
                        key={img}
                        type="button"
                        onClick={() => {
                          setActiveImageIndex(idx);
                          triggerBurst();
                        }}
                        className={`relative aspect-[16/9] overflow-hidden bg-black transition-all cursor-pointer ${
                          activeImageIndex === idx
                            ? "opacity-100 ring-2 ring-inset ring-white"
                            : "opacity-45 hover:opacity-85"
                        }`}
                      >
                        <Image
                          src={img}
                          alt={`Thumbnail ${idx + 1}`}
                          fill
                          sizes="200px"
                          className="object-cover object-top grayscale hover:grayscale-0 transition-all"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ) : project.architectureDiagram ? (
              <div className="border-2 border-white/30 bg-[#090909]/92 p-7 sm:p-10">
                <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-white/20 pb-5">
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/50">
                      SYSTEM ARCHITECTURE BLUEPRINT
                    </span>
                    <h2 className="mt-1 font-display text-2xl sm:text-4xl font-bold text-white">
                      {project.architectureDiagram.title}
                    </h2>
                  </div>
                  <span className="h-3 w-3 rotate-45 bg-white" />
                </div>

                <p className="mt-4 max-w-3xl text-sm sm:text-base text-white/70">
                  {project.architectureDiagram.subtitle}
                </p>

                <div className="mt-8 grid grid-cols-1 gap-px bg-white/20 border border-white/20 sm:grid-cols-2 lg:grid-cols-4">
                  {project.architectureDiagram.nodes.map((node) => (
                    <div key={node.step} className="bg-[#090909] p-6">
                      <span className="font-mono text-xs tracking-widest text-white/45">
                        {node.step}
                      </span>
                      <h3 className="mt-2 font-display text-lg font-bold text-white">
                        {node.label}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-white/65">
                        {node.sub}
                      </p>
                    </div>
                  ))}
                </div>

                <pre className="mt-7 overflow-x-auto border-l-4 border-white bg-white/[0.04] p-5 font-mono text-xs leading-relaxed text-white/85">
                  {project.architectureDiagram.payloadPreview}
                </pre>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      {/* ================================================================
          ACT II (WHITE WORLD): BIPOLAR BRIEF + TECH MATRIX + FAULT LINE
         ================================================================ */}
      <div
        ref={lightZoneRef}
        className="relative z-10 px-4 sm:px-12 py-16 sm:py-32 text-[#090909]"
      >
        <div className="mx-auto max-w-[1360px] space-y-16 sm:space-y-24">
          {/* BIPOLAR COLLISION BRIEF: CHALLENGE (BLACK MATTER) × ARCHITECTURE (WHITE MATTER) */}
          <div className="detail-bipolar-brief grid grid-cols-1 border-2 border-[#090909] lg:grid-cols-12">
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

          {/* KEY CAPABILITIES BAR */}
          {project.detail.features.length > 0 && (
            <div>
              <div className="mb-6 flex items-baseline justify-between border-b border-[#090909]/25 pb-3">
                <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-[-0.02em]">
                  Key{" "}
                  <span className="font-serif italic font-normal lowercase">
                    capabilities
                  </span>
                </h2>
                <span className="font-mono text-xs uppercase tracking-widest text-[#090909]/55">
                  0{project.detail.features.length} MODULES
                </span>
              </div>
              <div className="grid grid-cols-1 gap-px bg-[#090909] border-2 border-[#090909] sm:grid-cols-2 lg:grid-cols-4">
                {project.detail.features.map((feat, idx) => (
                  <div
                    key={feat}
                    className="group bg-[#F6F6F6]/95 p-6 transition-colors duration-300 hover:bg-[#090909] hover:text-[#F6F6F6]"
                  >
                    <span className="font-mono text-[11px] opacity-50">
                      0{idx + 1}
                    </span>
                    <p className="mt-3 font-display text-base sm:text-lg font-bold leading-snug">
                      {feat}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CORE TECHNOLOGIES MATRIX (INVERTS ON HOVER) */}
          <div>
            <div className="mb-6 flex items-baseline justify-between border-b border-[#090909]/25 pb-3">
              <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-[-0.02em]">
                Core{" "}
                <span className="font-serif italic font-normal lowercase">
                  arsenal
                </span>
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-px bg-[#090909] border-2 border-[#090909] sm:grid-cols-2 lg:grid-cols-4">
              {project.detail.techStack.map((tech) => {
                const IconComponent = ICON_MAP[tech.icon] || Code2;
                return (
                  <div
                    key={tech.name}
                    className="group bg-[#F6F6F6]/94 p-6 sm:p-7 transition-colors duration-300 hover:bg-[#090909] hover:text-[#F6F6F6]"
                  >
                    <IconComponent className="h-5 w-5" />
                    <h3 className="mt-4 font-display text-lg font-bold">
                      {tech.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed opacity-75">
                      {tech.purpose}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* EXECUTION PROCESS × ENGINEERING TRADE-OFFS FAULT LINE */}
          <div className="detail-fault-line relative">
            <div className="mb-10 grid grid-cols-1 gap-4 border-b border-[#090909]/25 pb-4 lg:grid-cols-12">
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

            <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-0">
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
                    className="fault-left border-2 border-[#090909] border-r-[6px] bg-[#F6F6F6]/95 p-6"
                  >
                    <span className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#090909]/55">
                      PHASE 0{i + 1}
                    </span>
                    <h3 className="mt-2 font-display text-xl font-bold text-[#090909]">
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
                    className="fault-right border-2 border-[#090909] border-l-[6px] bg-[#090909] p-6 sm:p-8 text-[#F6F6F6]"
                  >
                    <span className="font-mono text-xs uppercase tracking-[0.18em] text-white/50">
                      CONSTRAINT 0{idx + 1}
                    </span>
                    <h3 className="mt-2 font-display text-xl sm:text-2xl font-bold">
                      {ch.title}
                    </h3>
                    <p className="mt-3 text-sm sm:text-base leading-relaxed text-white/75">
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
        ref={finaleRef}
        className="relative z-10 px-4 sm:px-12 py-20 sm:py-36 text-white"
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
                className="group relative flex flex-col justify-between gap-6 overflow-hidden border-2 border-white bg-[#090909]/85 p-6 sm:p-12 transition-colors duration-400 sm:flex-row sm:items-end"
              >
                {/* Center-outward White Collision Shutter */}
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

                <span className="relative z-10 inline-flex h-16 w-16 shrink-0 items-center justify-center border-2 border-white text-white transition-colors group-hover:border-[#090909] group-hover:bg-[#090909] group-hover:text-[#F6F6F6]">
                  <ArrowRight className="h-6 w-6 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </div>
          )}
        </div>
      </footer>
    </div>
  );
}
