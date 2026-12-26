"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Compass,
  Copy,
  FolderGit2,
  Mail,
  Search,
  Terminal,
  X,
} from "lucide-react";
import { HERO_DATA, PROJECTS } from "@/lib/content";

interface CommandEntry {
  id: string;
  group: "Sections" | "Case Studies" | "Actions";
  title: string;
  subtitle: string;
  keywords: string;
  badge?: string;
  icon: "section" | "project" | "copy" | "link" | "mail";
  run: () => void;
}

export function CommandPalette() {
  const router = useRouter();
  const pathname = usePathname();
  const inputRef = useRef<HTMLInputElement>(null);

  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2200);
  }, []);

  const jumpToSection = useCallback(
    (id: string) => {
      setOpen(false);
      if (pathname === "/") {
        if (id === "top") {
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else {
          document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
        }
      } else {
        router.push(id === "top" ? "/" : `/#${id}`);
      }
    },
    [pathname, router]
  );

  const entries: CommandEntry[] = useMemo(() => {
    const sections: CommandEntry[] = [
      {
        id: "sec-top",
        group: "Sections",
        title: "Origin — Planetary Hero",
        subtitle: "Return to top opening sequence",
        keywords: "home origin hero top planets",
        badge: "00",
        icon: "section",
        run: () => jumpToSection("top"),
      },
      {
        id: "sec-works",
        group: "Sections",
        title: "Selected Works & Archive",
        subtitle: "4 Flagships + 5 Aftershock Systems",
        keywords: "works projects portfolio showcase flagships",
        badge: "01",
        icon: "section",
        run: () => jumpToSection("works"),
      },
      {
        id: "sec-craft",
        group: "Sections",
        title: "Craft & Stack Collider",
        subtitle: "Front-End Motion, Enterprise SDUI & Cross-Platform",
        keywords: "craft stack skills tech nextjs nuxt gsap kotlin",
        badge: "02",
        icon: "section",
        run: () => jumpToSection("craft"),
      },
      {
        id: "sec-story",
        group: "Sections",
        title: "Experience, Awards & Field Proof",
        subtitle: "Ex-Suitmedia, FILKOM UB Assistant & 3× National Honors",
        keywords: "story experience suitmedia awards recognition gallery ub",
        badge: "03",
        icon: "section",
        run: () => jumpToSection("story"),
      },
      {
        id: "sec-contact",
        group: "Sections",
        title: "Contact Finale",
        subtitle: HERO_DATA.email,
        keywords: "contact email hire reach collide",
        badge: "04",
        icon: "section",
        run: () => jumpToSection("contact"),
      },
    ];

    const projects: CommandEntry[] = PROJECTS.map((p) => ({
      id: `proj-${p.slug}`,
      group: "Case Studies",
      title: p.title,
      subtitle: `${p.clientOrContext} · ${p.tags.slice(0, 3).join(", ")}`,
      keywords: `${p.title} ${p.clientOrContext} ${p.category} ${p.tags.join(" ")} ${p.award ?? ""} ${p.year}`,
      badge: p.id,
      icon: "project",
      run: () => {
        setOpen(false);
        router.push(`/projects/${p.slug}`);
      },
    }));

    const actions: CommandEntry[] = [
      {
        id: "act-copy-email",
        group: "Actions",
        title: "Copy Email Address",
        subtitle: HERO_DATA.email,
        keywords: "copy email mail clipboard contact address",
        badge: "COPY",
        icon: "copy",
        run: () => {
          navigator.clipboard.writeText(HERO_DATA.email);
          setOpen(false);
          showToast("Email copied to clipboard");
        },
      },
      {
        id: "act-email",
        group: "Actions",
        title: "Compose Email",
        subtitle: `mailto:${HERO_DATA.email}`,
        keywords: "send email mailto contact",
        badge: "MAIL",
        icon: "mail",
        run: () => {
          setOpen(false);
          window.location.href = `mailto:${HERO_DATA.email}`;
        },
      },
      {
        id: "act-github",
        group: "Actions",
        title: "Open GitHub Profile",
        subtitle: "github.com/adenugii",
        keywords: "github code repos open source adenugii",
        badge: "EXT",
        icon: "link",
        run: () => {
          setOpen(false);
          window.open("https://github.com/adenugii", "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "act-linkedin",
        group: "Actions",
        title: "Open LinkedIn Profile",
        subtitle: "linkedin.com/in/adenugroho",
        keywords: "linkedin profile career resume network",
        badge: "EXT",
        icon: "link",
        run: () => {
          setOpen(false);
          window.open("https://linkedin.com/in/adenugroho", "_blank", "noopener,noreferrer");
        },
      },
    ];

    return [...sections, ...projects, ...actions];
  }, [jumpToSection, router, showToast]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return entries;
    const terms = q.split(/\s+/);
    return entries.filter((entry) => {
      const hay = `${entry.title} ${entry.subtitle} ${entry.keywords}`.toLowerCase();
      return terms.every((t) => hay.includes(t));
    });
  }, [entries, query]);

  useEffect(() => {
    setSelectedIdx(0);
  }, [query, open]);

  // Global keyboard shortcut: Ctrl+K / Cmd+K + custom event trigger from IncursionNav
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === "Escape" && open) {
        e.preventDefault();
        setOpen(false);
      }
    };
    const onCustomOpen = () => setOpen(true);

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-incursion-palette", onCustomOpen);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-incursion-palette", onCustomOpen);
    };
  }, [open]);

  useEffect(() => {
    if (open) {
      setQuery("");
      window.setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [open]);

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIdx((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIdx((prev) =>
        filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
      );
    } else if (e.key === "Enter" && filtered[selectedIdx]) {
      e.preventDefault();
      filtered[selectedIdx].run();
    }
  };

  if (!mounted) return null;

  const renderIcon = (kind: CommandEntry["icon"]) => {
    switch (kind) {
      case "section":
        return <Compass className="h-4 w-4 shrink-0" />;
      case "project":
        return <FolderGit2 className="h-4 w-4 shrink-0" />;
      case "copy":
        return <Copy className="h-4 w-4 shrink-0" />;
      case "mail":
        return <Mail className="h-4 w-4 shrink-0" />;
      default:
        return <ArrowUpRight className="h-4 w-4 shrink-0" />;
    }
  };

  const groups: CommandEntry["group"][] = ["Sections", "Case Studies", "Actions"];

  return createPortal(
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            key="incursion-command-palette"
            role="dialog"
            aria-modal="true"
            aria-label="Incursion Command Palette"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[130] flex items-start justify-center bg-black/80 px-4 pt-[10vh] sm:pt-[14vh] backdrop-blur-sm"
          >
            <motion.div
              initial={{ y: -16, scale: 0.98, opacity: 0 }}
              animate={{ y: 0, scale: 1, opacity: 1 }}
              exit={{ y: -12, scale: 0.98, opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[74dvh] w-full max-w-2xl flex-col overflow-hidden border-2 border-[#F6F6F6] bg-[#090909] text-[#F6F6F6] shadow-[0_28px_90px_rgba(0,0,0,0.9)]"
            >
              {/* Search Bar */}
              <div className="flex items-center gap-3 border-b-2 border-[#F6F6F6]/25 px-4 sm:px-5 py-4">
                <Search className="h-4 w-4 shrink-0 text-white/55" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={handleInputKeyDown}
                  placeholder="Jump to project, tech (Nuxt, GSAP, Kotlin), or action..."
                  className="w-full bg-transparent text-sm sm:text-base text-white placeholder:text-white/40 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close command palette"
                  className="flex h-7 w-7 shrink-0 items-center justify-center border border-white/25 text-white/70 hover:bg-white hover:text-[#090909] cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>

              {/* Results List */}
              <div className="flex-1 overflow-y-auto overscroll-contain p-2 sm:p-3">
                {filtered.length === 0 ? (
                  <div className="py-12 text-center font-mono text-xs uppercase tracking-[0.18em] text-white/45">
                    No matching coordinates for &ldquo;{query}&rdquo;
                  </div>
                ) : (
                  groups.map((groupName) => {
                    const groupItems = filtered.filter((i) => i.group === groupName);
                    if (!groupItems.length) return null;
                    return (
                      <div key={groupName} className="mb-3 last:mb-0">
                        <div className="px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-white/45">
                          {groupName}
                        </div>
                        <div className="space-y-0.5">
                          {groupItems.map((item) => {
                            const flatIdx = filtered.indexOf(item);
                            const isActive = flatIdx === selectedIdx;
                            return (
                              <button
                                key={item.id}
                                type="button"
                                onMouseEnter={() => setSelectedIdx(flatIdx)}
                                onClick={item.run}
                                className={`flex w-full items-center justify-between gap-4 px-3 py-3 text-left transition-colors cursor-pointer ${
                                  isActive
                                    ? "bg-[#F6F6F6] text-[#090909]"
                                    : "bg-transparent text-white hover:bg-white/[0.06]"
                                }`}
                              >
                                <div className="flex min-w-0 items-center gap-3.5">
                                  <span className={isActive ? "text-[#090909]" : "text-white/55"}>
                                    {renderIcon(item.icon)}
                                  </span>
                                  <div className="min-w-0">
                                    <p className="truncate font-display text-sm sm:text-base font-bold leading-snug">
                                      {item.title}
                                    </p>
                                    <p
                                      className={`truncate text-xs ${
                                        isActive ? "text-[#090909]/65" : "text-white/50"
                                      }`}
                                    >
                                      {item.subtitle}
                                    </p>
                                  </div>
                                </div>
                                {item.badge && (
                                  <span
                                    className={`shrink-0 border px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-widest ${
                                      isActive
                                        ? "border-[#090909]/30 text-[#090909]"
                                        : "border-white/20 text-white/50"
                                    }`}
                                  >
                                    {item.badge}
                                  </span>
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              {/* Footer Shortcuts */}
              <div className="flex items-center justify-between border-t border-white/15 bg-[#050505] px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-white/45">
                <div className="flex items-center gap-4">
                  <span>↑↓ Navigate</span>
                  <span>↵ Select</span>
                  <span>ESC Close</span>
                </div>
                <span className="hidden sm:inline-flex items-center gap-1.5">
                  <Terminal className="h-3 w-3" />
                  INCURSION INDEX
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Crisp Monochrome Toast Confirmation */}
      <AnimatePresence>
        {toast && (
          <motion.div
            key="palette-toast"
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 16, opacity: 0 }}
            className="fixed bottom-6 left-1/2 z-[140] flex -translate-x-1/2 items-center gap-2 border-2 border-[#F6F6F6] bg-[#090909] px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#F6F6F6] shadow-[0_12px_36px_rgba(0,0,0,0.65)]"
          >
            <Check className="h-3.5 w-3.5" />
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </>,
    document.body
  );
}
