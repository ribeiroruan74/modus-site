import { MessageCircle } from "lucide-react";
import { siteConfig, whatsappHref } from "@/config/site";
import { Reveal } from "@/components/ui/Reveal";
import { ModusSymbol } from "@/components/brand/ModusSymbol";
import { ContactForm } from "./ContactForm";

export function Contact() {
  const wa = whatsappHref();
  return (
    <section id="contato" className="relative isolate overflow-hidden border-t border-line py-24 md:py-36" aria-labelledby="contato-title">
      {/* símbolo ampliado ao fundo */}
      <ModusSymbol
        className="pointer-events-none absolute -right-[20%] top-10 -z-10 w-[120%] max-w-none text-soft/[0.035] md:-right-[8%] md:top-1/2 md:w-[80%] md:-translate-y-1/2"
      />
      <svg
        className="pointer-events-none absolute -right-[8%] top-1/2 -z-10 hidden w-[80%] -translate-y-1/2 md:block"
        viewBox="0 0 160 100"
        fill="none"
        aria-hidden
      >
        <path
          d="M68 50.6 L131 0 L160 0 L160 77 L133 100 L133 50.6 L124 50.6 L68 100 Z"
          stroke="var(--color-lime)"
          strokeOpacity="0.25"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      <div className="container-x grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="eyebrow flex items-center gap-3">
              <span className="inline-block h-3 w-[3px] bg-lime" aria-hidden />
              <span className="text-soft/80">07</span> Contato
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2
              id="contato-title"
              className="mt-8 text-[clamp(2.5rem,6.4vw,5.5rem)] font-medium leading-[0.98] tracking-[-0.045em]"
            >
              Seu próximo passo começa com uma <span className="text-lime">conversa.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-8 max-w-[38ch] text-lg leading-relaxed text-soft/70">
              Conte um pouco sobre seu negócio. Vamos descobrir como a tecnologia pode trabalhar a favor dele.
            </p>
          </Reveal>
          <Reveal delay={0.18} className="mt-10">
            <a
              href={wa ?? "#contato"}
              {...(wa ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="group inline-flex min-h-14 items-center gap-3 border border-line-strong px-6 font-medium text-soft transition-colors duration-300 hover:border-lime hover:text-lime"
              aria-label={wa ? "Falar pelo WhatsApp (abre em nova aba)" : "Falar pelo WhatsApp"}
              data-config-pending={wa ? undefined : "whatsapp"}
            >
              <MessageCircle className="h-5 w-5" strokeWidth={1.5} aria-hidden />
              Falar pelo WhatsApp
            </a>
            {siteConfig.contact.email ? (
              <p className="mt-6 text-sm text-graphite">
                ou escreva para{" "}
                <a className="text-soft underline-offset-4 hover:text-lime hover:underline" href={`mailto:${siteConfig.contact.email}`}>
                  {siteConfig.contact.email}
                </a>
              </p>
            ) : null}
          </Reveal>
        </div>

        <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
          <div className="clip-corner border border-line bg-carbon/90 p-6 backdrop-blur-sm [--cut:32px] sm:p-10">
            <p className="mb-10 font-display text-xl font-medium tracking-[-0.02em]">Solicitar uma proposta</p>
            <ContactForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
