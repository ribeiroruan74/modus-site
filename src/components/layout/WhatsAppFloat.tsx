"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { siteConfig, whatsappHref } from "@/config/site";

/** Botão fixo de WhatsApp, exibido depois do topo da página e fora do formulário. */
export function WhatsAppFloat() {
  const [show, setShow] = useState(false);
  const href = whatsappHref();

  useEffect(() => {
    // Some sobre o formulário para não cobrir o botão de envio.
    let overForm = false;
    const form = document.getElementById("contato");
    const update = () => setShow(window.scrollY > 520 && !overForm);
    const io = new IntersectionObserver(([e]) => {
      overForm = e.isIntersecting;
      update();
    }, { rootMargin: "0px 0px -20% 0px" });
    if (form) io.observe(form);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", update);
    };
  }, []);

  if (!href) return null;
  return (
    <AnimatePresence>
      {show ? (
        <motion.a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Falar com a Modus pelo WhatsApp ${siteConfig.contact.phone} (abre em nova aba)`}
          className="group fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-40 flex h-14 items-center gap-2 rounded-full bg-lime pl-4 pr-4 font-medium text-carbon shadow-[0_20px_50px_-15px_rgb(213_250_114/0.6)] transition-colors hover:bg-soft sm:right-6 sm:pr-5"
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <MessageCircle className="h-5 w-5" aria-hidden />
          <span className="hidden text-sm sm:inline">WhatsApp</span>
        </motion.a>
      ) : null}
    </AnimatePresence>
  );
}
