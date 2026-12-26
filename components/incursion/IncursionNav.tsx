"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { HERO_DATA, PROJECTS } from "@/lib/content";

interface IncursionNavProps {
  mode: "home" | "detail";
  activeSection?: string;
  onTriggerBurst?: () => void;
  /** Only for detail mode */
  projectIndex?: string;
  totalProjects?: string;
  nextProject?: { title: string; slug: string };
}

const HOME_SECTIONS = [
  { num: "00", id: "top", label: "Origin" },
  { num: "01", id: "works", label: "Selected Works" },
  { num: "02", id: "craft", label: "Craft & Stack" },
  { num: "03", id: "story", label: "Fault Line" },
  { num: "04", id: "contact", label: "Contact" },
];

export function IncursionNav({
  mode,
  activeSection = "top",
  onTriggerBurst,
  projectIndex,
  totalProjects,
  nextProject,
}: IncursionNavProps) {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [orbHovered, setOrbHovered] = useState(false);
  const flagships = PROJECTS.filter((p) => p.flagship);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const navigateToSection = (id: string) => {
    setMenuOpen(false);
    onTriggerBurst?.();

    if (mode === "home") {
      if (id === "top") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      router.push(id === "top" ? "/" : `/#${id}`);
    }
  };

  const renderHomeLink = (id: string, label: string) => {
    const isActive = activeSection === id;
    return (
      <button
        key={id}
        type="button"
        onClick={() => navigateToSection(id)}
        className="group relative py-1.5 px-2 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] cursor-pointer"
      >
        <span
          className={`relative z-10 transition-opacity duration-300 ${
            isActive ? "opacity-100" : "opacity-65 group-hover:opacity-100"
          }`}
        >
          {label}
        </span>

        {/* Opposing colliding hairline bars locking beneath the active/hovered link */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-1 bottom-0 flex h-[2px] items-center justify-center overflow-hidden"
        >
          <span
            className={`h-full w-1/2 bg-white transition-transform duration-300 origin-left ${
              isActive
                ? "scale-x-100"
                : "scale-x-0 group-hover:scale-x-100"
            }`}
          />
          <span
            className={`h-full w-1/2 bg-white transition-transform duration-300 origin-right ${
              isActive
                ? "scale-x-100"
                : "scale-x-0 group-hover:scale-x-100"
            }`}
          />
        </span>
      </button>
    );
  };

  return (
    <div className="contents">
      {/* TOP FLOATING COLLISION AXIS BAR (AUTO-INVERTS VIA MIX-BLEND-DIFFERENCE) */}
      <header
        className={`fixed inset-x-0 top-5 sm:top-6 z-[90] px-5 sm:px-10 pointer-events-none ${
          menuOpen ? "text-white mix-blend-difference" : "text-white mix-blend-difference"
        }`}
      >
        <nav
          aria-label="Primary Incursion Navigation"
          className="mx-auto grid max-w-[1360px] grid-cols-3 items-center"
        >
          {/* LEFT WING */}
          <div className="pointer-events-auto flex items-center justify-start gap-4 sm:gap-7">
            {mode === "home" ? (
              <>
                <div className="hidden md:flex items-center gap-6">
                  {renderHomeLink("works", "Works")}
                  {renderHomeLink("craft", "Craft")}
                </div>
                <button
                  type="button"
                  onClick={() => navigateToSection("top")}
                  className="md:hidden font-display text-xs font-black uppercase tracking-[0.22em] opacity-90 cursor-pointer"
                >
                  ADE
                </button>
              </>
            ) : (
              <Link
                href="/#works"
                className="group inline-flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] sm:tracking-[0.2em] opacity-85 transition-opacity hover:opacity-100"
              >
                <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
                <span>Works</span>
                {projectIndex && totalProjects && (
                  <span className="hidden sm:inline font-mono opacity-55 ml-2">
                    {projectIndex}/{totalProjects}
                  </span>
                )}
              </Link>
            )}
          </div>

          {/* CENTER EMBLEM: TWIN COLLIDING ORBS MENU TRIGGER */}
          <div className="pointer-events-auto flex justify-center">
            <button
              type="button"
              onClick={() => {
                setMenuOpen((prev) => !prev);
                onTriggerBurst?.();
              }}
              onMouseEnter={() => setOrbHovered(true)}
              onMouseLeave={() => setOrbHovered(false)}
              aria-label={menuOpen ? "Close incursion menu" : "Open incursion menu"}
              aria-expanded={menuOpen}
              className="group relative flex h-11 items-center justify-center gap-3 px-4 cursor-pointer"
            >
              {/* Left architectural wing tick */}
              <span
                aria-hidden="true"
                className={`hidden sm:block h-[1px] bg-white transition-all duration-300 ${
                  orbHovered || menuOpen ? "w-8 opacity-100" : "w-5 opacity-45"
                }`}
              />

              {/* Twin Colliding Planets / Orbs */}
              <span className="relative flex h-7 w-11 items-center justify-center">
                {/* Hollow World Ring (Left -> slams center) */}
                <span
                  aria-hidden="true"
                  className={`absolute h-5 w-5 rounded-full border-[1.75px] border-white transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    menuOpen
                      ? "translate-x-0 scale-110"
                      : orbHovered
                        ? "-translate-x-1"
                        : "-translate-x-2.5"
                  }`}
                />
                {/* Solid World Core (Right -> slams center) */}
                <span
                  aria-hidden="true"
                  className={`absolute h-5 w-5 rounded-full bg-white transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    menuOpen
                      ? "translate-x-0 scale-50"
                      : orbHovered
                        ? "translate-x-1"
                        : "translate-x-2.5"
                  }`}
                />
              </span>

              {/* Right architectural wing tick */}
              <span
                aria-hidden="true"
                className={`hidden sm:block h-[1px] bg-white transition-all duration-300 ${
                  orbHovered || menuOpen ? "w-8 opacity-100" : "w-5 opacity-45"
                }`}
              />
            </button>
          </div>

          {/* RIGHT WING */}
          <div className="pointer-events-auto flex items-center justify-end gap-4 sm:gap-7">
            {mode === "home" ? (
              <>
                <div className="hidden md:flex items-center gap-6">
                  {renderHomeLink("story", "Story")}
                  {renderHomeLink("contact", "Contact")}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen((prev) => !prev);
                    onTriggerBurst?.();
                  }}
                  className="md:hidden font-mono text-[11px] font-semibold uppercase tracking-[0.2em] opacity-85 cursor-pointer"
                >
                  {menuOpen ? "Close" : "Menu"}
                </button>
              </>
            ) : nextProject ? (
              <Link
                href={`/projects/${nextProject.slug}`}
                className="group inline-flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] sm:tracking-[0.2em] opacity-85 transition-opacity hover:opacity-100"
              >
                <span className="hidden sm:inline max-w-[140px] truncate">
                  {nextProject.title}
                </span>
                <span className="sm:hidden">Next</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            ) : null}
          </div>
        </nav>
      </header>

      {/* FULL-SCREEN SPLIT-POLARITY INCURSION FRACTURE MENU (PORTALED TO BODY FOR GSAP PIN SAFETY) */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {menuOpen && (
              <motion.div
                key="incursion-fracture-menu"
                role="dialog"
                aria-modal="true"
                aria-label="Incursion Navigation Menu"
                initial={{ opacity: 1 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 1, transition: { duration: 0.48 } }}
                className="fixed inset-0 z-[80] grid grid-cols-1 overflow-y-auto overscroll-contain lg:grid-cols-12 lg:overflow-hidden"
              >
            {/* LEFT HEMISPHERE: JET-BLACK MATTER SLAMS IN FROM LEFT */}
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: "0%" }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col justify-between bg-[#090909] px-5 pb-7 pt-20 text-[#F6F6F6] shadow-[-8px_0_0_#090909,0_0_0_2px_#090909] sm:px-14 lg:col-span-7 lg:pb-12 lg:pt-28"
            >
              <div className="flex flex-col divide-y divide-white/15 border-y border-white/15 my-auto">
                {HOME_SECTIONS.map((sec) => {
                  const isCurrent = mode === "home" && activeSection === sec.id;
                  return (
                    <button
                      key={sec.id}
                      type="button"
                      onClick={() => navigateToSection(sec.id)}
                      className="group relative flex items-center justify-between overflow-hidden py-4 sm:py-6 px-2.5 sm:px-3 text-left cursor-pointer"
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-[#F6F6F6] origin-center scale-x-0 transition-transform duration-350 ease-out group-hover:scale-x-100"
                      />
                      <div className="relative z-10 flex items-baseline gap-4 sm:gap-5">
                        <span className="font-mono text-[11px] sm:text-xs tracking-widest text-white/45 transition-colors group-hover:text-[#090909]/60">
                          {sec.num}
                        </span>
                        <span className="font-display text-2xl sm:text-5xl font-bold uppercase tracking-[-0.03em] text-white transition-colors group-hover:text-[#090909]">
                          {sec.label}
                        </span>
                      </div>
                      <span
                        className={`relative z-10 h-2.5 w-2.5 rotate-45 border transition-colors ${
                          isCurrent
                            ? "border-white bg-white group-hover:border-[#090909] group-hover:bg-[#090909]"
                            : "border-white/35 group-hover:border-[#090909]"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono uppercase tracking-[0.18em] text-white/45">
                <span>ADE NUGROHO</span>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    window.dispatchEvent(new Event("open-incursion-palette"));
                  }}
                  className="border border-white/25 px-2.5 py-1 text-[10px] text-white/75 transition-colors hover:bg-white hover:text-[#090909] cursor-pointer"
                >
                  CTRL+K INDEX
                </button>
              </div>
            </motion.div>

            {/* RIGHT HEMISPHERE: STARK WHITE MATTER SLAMS IN FROM RIGHT */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: "0%" }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col justify-between bg-[#F6F6F6] px-5 pb-10 pt-8 text-[#090909] sm:px-14 lg:col-span-5 lg:pb-12 lg:pt-28"
            >
              <div>
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#090909]/50">
                  FLAGSHIP CASE STUDIES
                </p>
                <div className="mt-5 divide-y divide-[#090909]/15 border-y border-[#090909]/15">
                  {flagships.map((p) => (
                    <Link
                      key={p.slug}
                      href={`/projects/${p.slug}`}
                      onClick={() => {
                        setMenuOpen(false);
                        onTriggerBurst?.();
                      }}
                      className="group flex items-center justify-between gap-4 py-4 px-2 transition-colors hover:bg-[#090909] hover:text-[#F6F6F6]"
                    >
                      <div>
                        <span className="font-mono text-[10px] opacity-55">
                          {p.id} · {p.year}
                        </span>
                        <p className="font-display text-lg sm:text-xl font-bold tracking-tight">
                          {p.title}
                        </p>
                      </div>
                      <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  ))}
                </div>
              </div>

              <div className="mt-8 space-y-4 border-t border-[#090909]/20 pt-6">
                <a
                  href={`mailto:${HERO_DATA.email}`}
                  className="block font-display text-base sm:text-lg font-bold tracking-tight underline underline-offset-4 hover:opacity-70"
                >
                  {HERO_DATA.email}
                </a>
                <div className="flex flex-wrap gap-6 text-xs font-bold uppercase tracking-[0.18em]">
                  {HERO_DATA.socials.map((s) => (
                    <a
                      key={s.name}
                      href={s.url}
                      target={s.url.startsWith("http") ? "_blank" : undefined}
                      rel={
                        s.url.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className="hover:opacity-60"
                    >
                      {s.name} ↗
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
}
