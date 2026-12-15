import { Clock, MessageCircle, ShieldCheck, Sparkles } from "lucide-react";
import { siteConfig, whatsappHref } from "@/config/site";
import { Reveal } from "@/components/ui/Reveal";
import { SplitWords } from "@/components/ui/SplitWords";
import { MascotLive } from "@/components/brand/MascotLive";
import { DiscoveryForm } from "@/components/discovery/DiscoveryForm";

const notes = [
  { Icon: Clock, text: "Leva menos de um minuto, sem cadastro." },
  { Icon: Sparkles, text: "Retornamos pelo WhatsApp que você informar." },
  { Icon: ShieldCheck, text: "Seus dados são usados só para responder ao seu pedido." },
];

export function Discovery() {
  const wa = whatsappHref();
  return (
    <section id="contato" aria-labelledby="discovery-title" className="relative isolate overflow-hidden py-24 md:py-36">
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-[-30%] left-[-10%] -z-10 h-[60rem] w-[60rem] rounded-full bg-[radial-gradient(circle_at_center,rgb(213_250_114/0.08),transparent_60%)]"
      />
      <div className="container-x grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="eyebrow flex items-center gap-3">
              <span className="font-mono text-lime">06</span>
              <span className="h-px w-8 bg-line-strong" aria-hidden />
              <span>
                Modus <span className="text-lime">/</span> Project Discovery
              </span>
            </p>
          </Reveal>
          <SplitWords
            id="discovery-title"
            text={[{ text: "Vamos entender o que seu negócio" }, { text: "precisa.", className: "text-lime" }]}
            className="mt-8 max-w-[14ch] text-[clamp(2.4rem,5.6vw,4.75rem)] font-medium leading-[0.98] tracking-[-0.05em]"
          />
          <Reveal delay={0.12}>
            <p className="mt-8 max-w-[42ch] text-lg leading-relaxed text-soft/70">
              Conte-nos um pouco sobre sua empresa e os desafios que deseja resolver. Vamos entender sua necessidade e
              avaliar como a tecnologia pode ajudar.
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <ul className="mt-10 space-y-4 border-t border-line pt-8">
              {notes.map(({ Icon, text }) => (
                <li key={text} className="flex items-center gap-3 text-sm text-soft/75">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line-strong">
                    <Icon className="h-4 w-4 text-lime" aria-hidden />
                  </span>
                  {text}
                </li>
              ))}
            </ul>
            {wa ? (
              <p className="mt-10 text-sm text-graphite">
                Prefere conversar direto?{" "}
                <a
                  href={wa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-soft underline-offset-4 hover:text-lime hover:underline"
                  aria-label={`Falar pelo WhatsApp ${siteConfig.contact.phone} (abre em nova aba)`}
                >
                  <MessageCircle className="h-4 w-4" aria-hidden /> WhatsApp {siteConfig.contact.phone}
                </a>
              </p>
            ) : null}
          </Reveal>
        </div>

        <Reveal delay={0.1} className="relative min-w-0 lg:col-span-7">
          <div aria-hidden className="absolute -top-[52px] right-8 z-0 w-[92px] sm:right-12 sm:w-[110px]">
            <div className="h-[56px] overflow-hidden sm:h-[66px]">
              <MascotLive className="w-full text-lime" eyeColor="#101110" range={30} title="Mascote da Modus" />
            </div>
          </div>
          <div className="relative z-10 rounded-[2rem] border border-line-strong bg-carbon-2/95 p-5 backdrop-blur-sm sm:p-8 lg:p-10">
            <DiscoveryForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
