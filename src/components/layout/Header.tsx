"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Logo } from "@/components/brand/Logo";

const ease = [0.16, 1, 0.3, 1] as const;

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 160, damping: 30, mass: 0.3 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Destaca o item do menu correspondente à seção visível.
  useEffect(() => {
    const els = siteConfig.nav
      .map((n) => document.getElementById(n.href.slice(1)))
      .filter((el): el is HTMLElement => Boolean(el));
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const solid = scrolled || open;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${
          solid ? "border-b border-line bg-carbon/75 backdrop-blur-xl" : "border-b border-transparent bg-transparent"
        }`}
      >
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-10 focus:rounded-full focus:bg-lime focus:px-4 focus:py-2 focus:text-carbon"
        >
          Pular para o conteúdo
        </a>
        <div
          className={`container-x flex items-center justify-between gap-6 transition-[height] duration-500 ${
            scrolled ? "h-16" : "h-20 md:h-24"
          }`}
        >
          <Link href="/" aria-label="Modus, voltar ao início" onClick={() => setOpen(false)} className="shrink-0">
            <Logo size={24} />
          </Link>

          <nav aria-label="Principal" className="hidden lg:block">
            <ul className="flex items-center rounded-full border border-line bg-carbon/40 p-1 backdrop-blur-md">
              {siteConfig.nav.map((item) => {
                const isActive = active === item.href;
                return (
                  <li key={item.href} className="relative">
                    {isActive ? (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 rounded-full bg-soft/[0.08]"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        aria-hidden
                      />
                    ) : null}
                    <a
                      href={item.href}
                      aria-current={isActive ? "true" : undefined}
                      className={`relative block rounded-full px-4 py-2 text-sm transition-colors duration-300 hover:text-soft ${
                        isActive ? "text-soft" : "text-soft/60"
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={siteConfig.cta.href}
              className="group hidden items-center gap-2 rounded-full bg-lime px-5 py-2.5 text-sm font-medium text-carbon transition-colors duration-300 hover:bg-soft sm:inline-flex"
            >
              {siteConfig.cta.label}
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="menu-mobile"
              aria-label={open ? "Fechar menu" : "Abrir menu"}
              className="relative flex h-11 w-11 items-center justify-center rounded-full border border-line-strong lg:hidden"
            >
              <span
                className={`absolute h-px w-4 bg-soft transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-[3px]"}`}
              />
              <span
                className={`absolute h-px w-4 bg-soft transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-[3px]"}`}
              />
            </button>
          </div>
        </div>
        <motion.div
          aria-hidden
          className="absolute inset-x-0 bottom-[-1px] h-px origin-left bg-lime"
          style={{ scaleX: progress, opacity: scrolled ? 1 : 0 }}
        />
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="menu-mobile"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-40 flex flex-col bg-carbon/97 pt-24 backdrop-blur-xl lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <nav aria-label="Menu móvel" className="container-x flex flex-1 flex-col">
              <ul className="border-t border-line">
                {siteConfig.nav.map((item, i) => (
                  <motion.li
                    key={item.href}
                    className="border-b border-line"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease, delay: 0.04 * i + 0.05 }}
                  >
                    <a
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="flex items-center justify-between py-4 font-display text-[clamp(1.6rem,7vw,2.25rem)] font-medium tracking-[-0.03em]"
                    >
                      {item.label}
                      <span className="font-mono text-xs text-graphite">0{i + 1}</span>
                    </a>
                  </motion.li>
                ))}
              </ul>
              <motion.div
                className="mt-auto pb-[max(2rem,env(safe-area-inset-bottom))] pt-8"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease, delay: 0.35 }}
              >
                <a
                  href={siteConfig.cta.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-14 items-center justify-center gap-2 rounded-full bg-lime font-medium text-carbon"
                >
                  {siteConfig.cta.label} <ArrowUpRight className="h-4 w-4" aria-hidden />
                </a>
                <p className="mt-5 text-center text-xs text-graphite">{siteConfig.slogan}</p>
              </motion.div>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
