"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowUpRight, Check, Copy } from "lucide-react";
import { HERO_DATA } from "@/lib/content";
import { createInitialIncursionState } from "@/components/incursion/incursion-state";
import { IncursionSplashSmoke } from "@/components/incursion/IncursionSplashSmoke";
import { IncursionGalaxy } from "@/components/incursion/IncursionGalaxy";
import { MonochromeOrb } from "@/components/incursion/MonochromeOrb";
import { IncursionNav } from "@/components/incursion/IncursionNav";
import { WorksCollisionStage } from "@/components/incursion/WorksCollisionStage";
import { CraftColliderSection } from "@/components/incursion/CraftColliderSection";
import { StoryFaultLineSection } from "@/components/incursion/StoryFaultLineSection";

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

export function IncursionExperience() {
  const rootRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef(createInitialIncursionState());

  const heroPinRef = useRef<HTMLElement>(null);
  const worksWrapRef = useRef<HTMLDivElement>(null);
  const lightWorldRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLElement>(null);

  const [activeSection, setActiveSection] = useState("top");
  const [copied, setCopied] = useState(false);

  const triggerImpactBurst = useCallback(() => {
    stateRef.current.burstNonce += 1;
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    let impactFired = false;

    const ctx = gsap.context(() => {
      // Global scroll velocity for Galaxy star warp
      ScrollTrigger.create({
        trigger: rootRef.current,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          stateRef.current.velocity = self.getVelocity();
        },
      });

      // Track active nav section for the Twin-Orb Collision Axis Nav
      const sectionIds = ["works", "craft", "story", "contact"];
      sectionIds.forEach((id) => {
        const el = document.getElementById(id);
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: "top 45%",
          end: "bottom 45%",
          onEnter: () => setActiveSection(id),
          onEnterBack: () => setActiveSection(id),
        });
      });

      // ================================================================
      // 1. HERO PLANETARY INCURSION: TWIN PLANETS + ADE / NUGROHO COLLIDE
      // ================================================================
      if (heroPinRef.current) {
        const incTl = gsap.timeline({
          scrollTrigger: {
            trigger: heroPinRef.current,
            start: "top top",
            end: "+=195%",
            pin: true,
            scrub: 0.75,
            onEnter: () => setActiveSection("top"),
            onEnterBack: () => setActiveSection("top"),
            onUpdate: (self) => {
              const p = self.progress;
              stateRef.current.incursion = p;

              // Fire simultaneous Navier-Stokes explosion + Galaxy warp + Orb shockwave at planetary smash (0.49)
              if (p >= 0.49 && !impactFired) {
                impactFired = true;
                stateRef.current.burstNonce += 1;
              } else if (p < 0.42 && impactFired) {
                impactFired = false;
              }

              // Reality sharply inverts across planetary detonation (0.48 -> 0.56)
              stateRef.current.invert = gsap.utils.clamp(
                0,
                1,
                (p - 0.48) / 0.08
              );
              // Double planetary shockwave expands outward (0.49 -> 0.86)
              stateRef.current.shockwave = gsap.utils.clamp(
                0,
                1,
                (p - 0.49) / 0.37
              );
              // 2 Distant Planets visible from frame 0, vanish cleanly right inside impact detonation (0.50 -> 0.58)
              stateRef.current.planetsStrength =
                1 - gsap.utils.clamp(0, 1, (p - 0.5) / 0.08);
              // Fused Luminous White Orb is BORN from the collision (0.52 -> 0.66) behind Ade, fades out at tail (0.86 -> 1.0)
              const orbBorn = gsap.utils.clamp(0, 1, (p - 0.52) / 0.14);
              const orbFade = 1 - gsap.utils.clamp(0, 1, (p - 0.86) / 0.14);
              stateRef.current.orbStrength = orbBorn * orbFade;
            },
          },
        });

        // Pre-impact: GRAVITY RECEDE — pure GPU-composited scale + opacity (zero mobile filter-blur lag!)
        incTl
          .to(
            ".hero-title-cluster",
            {
              scale: 0.8,
              y: -18,
              opacity: 0,
              duration: 0.25,
              ease: "power2.in",
            },
            0.02
          )
          // PLANETARY IMPACT FLASH & STAGE TREMOR (0.49)
          .fromTo(
            ".impact-flash",
            { opacity: 0 },
            { opacity: 0.95, duration: 0.04, ease: "power4.out" },
            0.48
          )
          .to(".impact-flash", { opacity: 0, duration: 0.15 }, 0.52)
          .to(
            ".incursion-stage",
            {
              keyframes: [
                { x: -13, y: 6, duration: 0.02 },
                { x: 13, y: -6, duration: 0.02 },
                { x: -8, y: 4, duration: 0.02 },
                { x: 4, y: -2, duration: 0.02 },
                { x: 0, y: 0, duration: 0.03 },
              ],
            },
            0.49
          )
          // POST-IMPACT: Ade in BLACK SHIRT rises out of the fused Luminous White Orb inside Black World!
          .fromTo(
            ".portrait-post-impact",
            { scale: 1.14, y: 54, opacity: 0 },
            { scale: 1, y: 0, opacity: 1, duration: 0.25, ease: "power3.out" },
            0.54
          )
          .fromTo(
            ".black-world-manifesto",
            { y: 42, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.22, ease: "power3.out" },
            0.59
          )
          .to(
            ".portrait-post-impact, .black-world-manifesto",
            { opacity: 0, y: -32, duration: 0.14 },
            0.86
          );
      }

      // ================================================================
      // 2. WORKS COLLISION STAGE (BLACK WORLD)
      // ================================================================
      if (worksWrapRef.current) {
        ScrollTrigger.create({
          trigger: worksWrapRef.current,
          start: "top 80%",
          end: "bottom 20%",
          onEnter: () => {
            stateRef.current.invert = 1;
            stateRef.current.shockwave = 0;
            stateRef.current.planetsStrength = 0;
            stateRef.current.orbStrength = 0;
          },
          onEnterBack: () => {
            stateRef.current.invert = 1;
            stateRef.current.shockwave = 0;
            stateRef.current.planetsStrength = 0;
            stateRef.current.orbStrength = 0;
          },
        });

        gsap.fromTo(
          ".works-collide-left",
          { x: -90, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".works-collision-header",
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          }
        );

        gsap.fromTo(
          ".works-collide-right",
          { x: 90, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".works-collision-header",
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      // ================================================================
      // 3. CRAFT & STORY: POLARITY FLIPS BACK TO WHITE WORLD + COLLIDING STRATA
      // ================================================================
      if (lightWorldRef.current) {
        ScrollTrigger.create({
          trigger: lightWorldRef.current,
          start: "top 72%",
          end: "top 22%",
          scrub: true,
          onUpdate: (self) => {
            stateRef.current.invert = 1 - self.progress;
            stateRef.current.planetsStrength = 0;
            stateRef.current.orbStrength = 0;
          },
        });

        gsap.fromTo(
          ".craft-collide-left",
          { x: -85, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            stagger: 0.16,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".craft-strata-wrapper",
              start: "top 82%",
              toggleActions: "play none none reverse",
            },
          }
        );

        gsap.fromTo(
          ".craft-collide-right",
          { x: 85, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            stagger: 0.16,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".craft-strata-wrapper",
              start: "top 82%",
              toggleActions: "play none none reverse",
            },
          }
        );

        gsap.fromTo(
          ".converge-left",
          { x: -72, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            stagger: 0.14,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".convergence-grid",
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          }
        );

        gsap.fromTo(
          ".converge-right",
          { x: 72, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            stagger: 0.14,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".convergence-grid",
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      // ================================================================
      // 4. CONTACT FINALE: FLIP TO BLACK WORLD + ROCK-STEADY LUMINOUS ORB
      // ================================================================
      if (contactRef.current) {
        ScrollTrigger.create({
          trigger: contactRef.current,
          start: "top 78%",
          end: "top 22%",
          scrub: true,
          onUpdate: (self) => {
            stateRef.current.invert = self.progress;
            stateRef.current.incursion = 0;
            stateRef.current.shockwave = 0;
            stateRef.current.planetsStrength = 0;
            stateRef.current.orbStrength = self.progress * 0.92;
          },
        });

        gsap.fromTo(
          ".contact-collide-left",
          { x: -110, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.95,
            ease: "power3.out",
            scrollTrigger: {
              trigger: contactRef.current,
              start: "top 72%",
              toggleActions: "play none none reverse",
            },
          }
        );

        gsap.fromTo(
          ".contact-collide-right",
          { x: 110, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.95,
            ease: "power3.out",
            scrollTrigger: {
              trigger: contactRef.current,
              start: "top 72%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(HERO_DATA.email);
    setCopied(true);
    triggerImpactBurst();
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div ref={rootRef} className="relative min-h-screen">
      {/* PERSISTENT MONOCHROME REACTBITS WEBGL2 ENGINES */}
      <IncursionSplashSmoke stateRef={stateRef} />
      <IncursionGalaxy stateRef={stateRef} />
      <MonochromeOrb stateRef={stateRef} />

      {/* TWIN-ORB COLLISION AXIS NAVIGATION + SPLIT-POLARITY FRACTURE MENU */}
      <IncursionNav
        mode="home"
        activeSection={activeSection}
        onTriggerBurst={triggerImpactBurst}
      />

      {/* ================================================================
          ACT I: PURE TYPOGRAPHIC OPENING (WHITE WORLD) -> PLANETARY COLLISION -> BLACK SHIRT REVEAL (BLACK WORLD)
         ================================================================ */}
      <div>
      <section
        ref={heroPinRef}
        className="incursion-stage relative z-10 h-[100lvh] w-full overflow-hidden"
      >
        {/* Detonation Flash */}
        <div
          aria-hidden="true"
          className="impact-flash pointer-events-none absolute inset-0 z-40 bg-white opacity-0"
        />

        {/* PHASE A: CLEAN CENTERED TITLE INSIDE 100svh SAFE-FRAME (PERFECTLY CENTERED EVEN WITH MOBILE URL BAR OPEN) */}
        <div className="hero-title-cluster absolute inset-x-0 top-0 z-20 flex h-[100svh] flex-col items-center justify-center px-5 text-center will-change-transform">
          <h1 className="font-display text-[clamp(2.5rem,11vw,7.8rem)] font-black uppercase leading-[0.92] tracking-[-0.04em] text-[#090909] drop-shadow-[0_0_24px_rgba(246,246,246,0.92)] select-none">
            Ade Nugroho
          </h1>

          <div className="mt-6 sm:mt-7 flex items-stretch border-2 border-[#090909] bg-[#090909] text-[#F6F6F6] shadow-[0_14px_40px_rgba(0,0,0,0.2)]">
            <div className="flex items-center px-4 py-2.5 sm:px-7">
              <span className="font-display text-[10px] sm:text-xs font-bold uppercase tracking-[0.24em] sm:tracking-[0.28em] pl-[0.24em] sm:pl-[0.28em]">
                Front-End Engineer
              </span>
            </div>
            <button
              type="button"
              onClick={() => scrollTo("works")}
              aria-label="Scroll to trigger planetary incursion"
              className="flex w-10 sm:w-11 items-center justify-center border-l border-[#F6F6F6]/30 bg-[#F6F6F6] text-[#090909] transition-colors hover:bg-[#090909] hover:text-[#F6F6F6] cursor-pointer"
            >
              <ArrowDown className="h-4 w-4 animate-bounce" />
            </button>
          </div>
        </div>

        {/* PHASE B (POST-INCURSION): ADE IN BLACK SHIRT ANCHORED FLUSH TO PHYSICAL BOTTOM (ZERO FLOATING CUT) */}
        <div className="portrait-post-impact pointer-events-none absolute inset-x-0 bottom-0 z-20 flex h-[80lvh] sm:h-[84vh] items-end justify-center opacity-0 will-change-transform">
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-12 mx-auto h-[62lvh] sm:h-[68vh] w-[min(92vw,640px)] bg-[radial-gradient(circle_at_50%_46%,rgba(255,255,255,0.22)_0%,rgba(255,255,255,0.06)_44%,transparent_72%)]"
          />
          <div className="relative h-full w-[min(92vw,520px)]">
            <Image
              src="/me-black.png"
              alt="Ade Nugroho"
              fill
              priority
              sizes="(max-width: 768px) 92vw, 520px"
              className="cutout-eclipse-on-black object-contain object-bottom"
            />
          </div>
        </div>

        {/* POST-INCURSION MANIFESTO (SAFE ABOVE MOBILE CHROME) */}
        <div className="black-world-manifesto pointer-events-none absolute inset-x-0 bottom-16 sm:bottom-14 z-30 flex flex-col items-center px-5 text-center text-white opacity-0 will-change-transform">
          <p className="max-w-4xl font-display text-[clamp(1.35rem,5.2vw,3.3rem)] font-medium leading-[1.15] tracking-[-0.025em] drop-shadow-[0_6px_26px_rgba(0,0,0,0.95)]">
            Where visual{" "}
            <span className="font-serif italic font-normal">impact</span>{" "}
            collides with enterprise engineering.
          </p>
          <p className="mt-3.5 sm:mt-4 max-w-xl border border-white/25 bg-[#090909]/90 px-3.5 sm:px-4 py-1.5 text-[10px] sm:text-xs font-medium leading-relaxed tracking-[0.14em] sm:tracking-[0.18em] uppercase text-white/85">
            Ex-Suitmedia Front-End Intern · Universitas Brawijaya 3.87 · 3× National Awardee
          </p>
        </div>
      </section>
      </div>

      {/* ================================================================
          ACT II: SELECTED WORKS COLLISION STAGE (BLACK WORLD)
         ================================================================ */}
      <div ref={worksWrapRef}>
        <WorksCollisionStage onImpact={triggerImpactBurst} />
      </div>

      {/* ================================================================
          ACT III: CRAFT COLLIDER + FAULT LINE STORY (WHITE WORLD)
         ================================================================ */}
      <div ref={lightWorldRef}>
        <CraftColliderSection onImpact={triggerImpactBurst} />
        <StoryFaultLineSection />
      </div>

      {/* ================================================================
          ACT IV: FINAL INCURSION (BLACK WORLD + LUMINOUS CURSOR-REACTIVE ORB)
         ================================================================ */}
      <footer
        id="contact"
        ref={contactRef}
        className="relative z-10 flex min-h-[84svh] sm:min-h-[92vh] flex-col justify-between px-4 sm:px-12 pb-8 sm:pb-10 pt-24 sm:pt-28 text-white overflow-hidden"
      >
        <div />

        <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center">
          <div className="w-full space-y-1 text-center">
            <h2 className="contact-collide-left font-display text-[clamp(2.9rem,12vw,8.5rem)] font-black uppercase leading-[0.88] tracking-[-0.045em] text-white">
              Let&apos;s
            </h2>
            <p className="contact-collide-right font-serif italic text-[clamp(2.9rem,12vw,8.5rem)] font-normal leading-[0.88] tracking-[-0.03em] text-white/90">
              collide.
            </p>
          </div>

          <div className="mt-10 sm:mt-14 grid w-full max-w-2xl grid-cols-1 border-2 border-white bg-[#090909]/92 lg:backdrop-blur-sm sm:grid-cols-12">
            <a
              href={`mailto:${HERO_DATA.email}`}
              onClick={triggerImpactBurst}
              className="group flex items-center justify-between gap-3 bg-[#F6F6F6] px-5 sm:px-6 py-4 text-xs sm:text-sm font-bold uppercase tracking-[0.12em] sm:tracking-[0.14em] text-[#090909] transition-colors duration-300 hover:bg-[#090909] hover:text-[#F6F6F6] sm:col-span-8"
            >
              <span className="truncate">{HERO_DATA.email}</span>
              <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className="flex items-center justify-center gap-2 border-t-2 border-white px-5 sm:px-6 py-4 text-xs font-bold uppercase tracking-[0.16em] text-white transition-colors duration-300 hover:bg-[#F6F6F6] hover:text-[#090909] sm:col-span-4 sm:border-l-2 sm:border-t-0 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  <span>Copy Mail</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="mx-auto mt-16 sm:mt-20 flex w-full max-w-[1360px] flex-col items-center justify-between gap-4 border-t border-white/20 pt-6 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.18em] sm:tracking-[0.2em] text-white/65 sm:flex-row">
          <span>Ade Nugroho · {HERO_DATA.location}</span>
          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-8">
            {HERO_DATA.socials.map((s) => (
              <a
                key={s.name}
                href={s.url}
                target={s.url.startsWith("http") ? "_blank" : undefined}
                rel={
                  s.url.startsWith("http") ? "noopener noreferrer" : undefined
                }
                className="transition-colors hover:text-white"
              >
                {s.name} ↗
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
