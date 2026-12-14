"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { siteConfig } from "@/config/site";
import { Logo } from "@/components/brand/Logo";
import { ModusSymbol } from "@/components/brand/ModusSymbol";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // destaca o item do menu correspondente à seção visível
  useEffect(() => {
    const ids = siteConfig.nav.map((n) => n.href.slice(1));
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        });
      },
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

  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${
        scrolled || open
          ? "border-b border-line bg-carbon/80 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:bg-lime focus:px-4 focus:py-2 focus:text-carbon"
      >
        Pular para o conteúdo
      </a>
      <div
        className={`container-x flex items-center justify-between transition-[height] duration-500 ${
          scrolled ? "h-16" : "h-20 md:h-24"
        }`}
      >
        <Link href="#topo" aria-label="Modus, voltar ao início" onClick={() => setOpen(false)}>
          <Logo size={26} />
        </Link>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={`relative px-4 py-2 text-sm transition-colors duration-300 hover:text-soft ${
                    active === item.href ? "text-soft" : "text-soft/60"
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute inset-x-4 -bottom-0.5 h-px origin-left bg-lime transition-transform duration-500 ${
                      active === item.href ? "scale-x-100" : "scale-x-0"
                    }`}
                    aria-hidden
                  />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#contato"
            className="clip-corner hidden min-h-11 items-center bg-lime px-5 text-sm font-medium text-carbon transition-colors duration-300 [--cut:10px] hover:bg-soft sm:inline-flex"
          >
            Solicitar proposta
          </a>
          <button
            type="button"
            className="relative inline-flex h-11 w-11 items-center justify-center border border-line-strong lg:hidden"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            aria-controls="menu-mobile"
            onClick={() => setOpen((v) => !v)}
          >
            <span
              className={`absolute h-px w-5 bg-soft transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-[4px]"}`}
            />
            <span
              className={`absolute h-px w-5 bg-soft transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-[4px]"}`}
            />
          </button>
        </div>
      </div>

    </header>
      <AnimatePresence>
        {open ? (
          <motion.div
            id="menu-mobile"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-0 bottom-0 top-16 z-40 flex flex-col overflow-y-auto bg-carbon lg:hidden"
          >
            <ModusSymbol className="pointer-events-none absolute -bottom-10 -right-16 w-[120%] max-w-none text-soft/[0.03]" />
            <nav aria-label="Menu mobile" className="container-x relative flex flex-1 flex-col pt-8">
              <ul className="border-t border-line">
                {siteConfig.nav.map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.12 + i * 0.05, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="border-b border-line"
                  >
                    <a
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="flex items-baseline justify-between py-5 font-display text-[clamp(1.75rem,8vw,2.5rem)] font-medium tracking-[-0.03em]"
                    >
                      {item.label}
                      <span className="font-sans text-xs text-graphite">0{i + 1}</span>
                    </a>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-auto pb-10 pt-10">
                <a
                  href="#contato"
                  onClick={() => setOpen(false)}
                  className="clip-corner flex min-h-14 w-full items-center justify-center bg-lime text-base font-medium text-carbon [--cut:12px]"
                >
                  Solicitar proposta
                </a>
                <p className="mt-6 text-sm text-graphite">{siteConfig.slogan}</p>
              </div>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
