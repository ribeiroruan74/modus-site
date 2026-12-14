import Link from "next/link";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { siteConfig, whatsappHref } from "@/config/site";
import { Reveal } from "@/components/ui/Reveal";
import { SplitWords } from "@/components/ui/SplitWords";
import { MascotLive } from "@/components/brand/MascotLive";
import { ContactForm } from "./ContactForm";

export function Contact() {
  const wa = whatsappHref();
  const { email } = siteConfig.contact;
  return (
    <section id="contato" aria-labelledby="contato-title" className="relative isolate overflow-hidden py-24 md:py-36">
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-[-30%] left-[-10%] -z-10 h-[60rem] w-[60rem] rounded-full bg-[radial-gradient(circle_at_center,rgb(213_250_114/0.08),transparent_60%)]"
      />
      <div className="container-x grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="eyebrow flex items-center gap-3">
              <span className="font-mono text-lime">07</span>
              <span className="h-px w-8 bg-line-strong" aria-hidden />
              <span>Contato</span>
            </p>
          </Reveal>
          <SplitWords
            id="contato-title"
            text={[{ text: "Seu próximo passo começa" }, { text: "aqui.", className: "text-lime" }]}
            className="mt-8 max-w-[12ch] text-[clamp(2.6rem,6.4vw,5.5rem)] font-medium leading-[0.96] tracking-[-0.05em]"
          />
          <Reveal delay={0.12}>
            <p className="mt-8 max-w-[38ch] text-lg leading-relaxed text-soft/70">
              Conte um pouco sobre seu negócio. Vamos descobrir como a tecnologia pode ajudar sua operação a evoluir.
            </p>
          </Reveal>
          <Reveal delay={0.18} className="mt-10 space-y-4">
            {wa ? (
              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-14 items-center gap-3 rounded-full border border-line-strong px-6 font-medium text-soft transition-colors duration-300 hover:border-lime hover:text-lime"
                aria-label="Falar pelo WhatsApp (abre em nova aba)"
              >
                <MessageCircle className="h-5 w-5" strokeWidth={1.5} aria-hidden />
                Falar pelo WhatsApp
              </a>
            ) : null}
            {email ? (
              <p className="text-sm text-graphite">
                ou escreva para{" "}
                <a className="text-soft underline-offset-4 hover:text-lime hover:underline" href={`mailto:${email}`}>
                  {email}
                </a>
              </p>
            ) : null}
            <p className="text-sm text-graphite">
              Antes de conversar, quer ver na prática?{" "}
              <Link href={siteConfig.demos.ai} className="inline-flex items-center gap-1 text-soft hover:text-lime">
                Modus.AI <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
              </Link>{" "}
              ·{" "}
              <Link href={siteConfig.demos.flow} className="inline-flex items-center gap-1 text-soft hover:text-lime">
                Modus.Flow <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
              </Link>
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="relative lg:col-span-7">
          {/* mascote espiando por cima do formulário */}
          <div aria-hidden className="absolute -top-[52px] right-8 z-0 w-[92px] sm:right-12 sm:w-[110px]">
            <div className="h-[56px] overflow-hidden sm:h-[66px]">
              <MascotLive className="w-full text-lime" eyeColor="#101110" range={30} title="Mascote da Modus" />
            </div>
          </div>
          <div className="relative z-10 rounded-[2rem] border border-line-strong bg-carbon-2/95 p-6 backdrop-blur-sm sm:p-10">
            <p className="mb-10 font-display text-xl font-medium tracking-[-0.02em]">Conte sobre o seu negócio</p>
            <ContactForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
