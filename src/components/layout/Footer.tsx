import Link from "next/link";
import { siteConfig, whatsappHref } from "@/config/site";
import { areas } from "@/content/home";
import { Logo } from "@/components/brand/Logo";
import { WORDMARK_DOT, WORDMARK_LETTERS, WORDMARK_VIEWBOX } from "@/components/brand/marks";

const socialLabels: Record<string, string> = {
  instagram: "Instagram",
  linkedin: "LinkedIn",
  youtube: "YouTube",
  github: "GitHub",
};

/** Links internos funcionam na home e nas demais páginas. */
const toHome = (href: string, onHome: boolean) => (onHome ? href : `/${href}`);

export function Footer({ onHome = true }: { onHome?: boolean }) {
  const socials = Object.entries(siteConfig.social).filter(([, url]) => Boolean(url));
  const wa = whatsappHref();
  const { email, phone, address } = siteConfig.contact;

  return (
    <footer className="relative overflow-hidden border-t border-line pt-20 md:pt-28" aria-labelledby="footer-title">
      <h2 id="footer-title" className="sr-only">
        Rodapé
      </h2>
      <div className="container-x">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logo size={30} />
            <p className="mt-6 max-w-[24ch] font-display text-2xl font-medium leading-tight tracking-[-0.03em] text-soft/90">
              {siteConfig.slogan}
            </p>
            <p className="mt-4 max-w-[42ch] text-sm leading-relaxed text-graphite">
              Empresa de soluções tecnológicas: desenvolvimento digital, inteligência artificial e automação de processos
              para pequenas e médias empresas.
            </p>
            <a
              href={toHome(siteConfig.cta.href, onHome)}
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-lime px-5 py-2.5 text-sm font-medium text-carbon transition-colors hover:bg-soft"
            >
              {siteConfig.cta.label}
            </a>
          </div>

          <nav aria-label="Rodapé" className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-7">
            <div>
              <p className="eyebrow">Navegação</p>
              <ul className="mt-5 space-y-3 text-sm">
                {siteConfig.nav.map((n) => (
                  <li key={n.href}>
                    <a href={toHome(n.href, onHome)} className="text-soft/70 transition-colors hover:text-lime">
                      {n.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="eyebrow">Áreas de atuação</p>
              <ul className="mt-5 space-y-3 text-sm">
                {areas.map((a) => (
                  <li key={a.key}>
                    <a href={toHome("#solucoes", onHome)} className="text-soft/70 transition-colors hover:text-lime">
                      {a.name}
                    </a>
                  </li>
                ))}
              </ul>
              <p className="eyebrow mt-10">Demonstrações</p>
              <ul className="mt-5 space-y-3 text-sm">
                <li>
                  <Link href={siteConfig.demos.ai} className="text-soft/70 transition-colors hover:text-lime">
                    Modus.AI
                  </Link>
                </li>
                <li>
                  <Link href={siteConfig.demos.flow} className="text-soft/70 transition-colors hover:text-lime">
                    Modus.Flow
                  </Link>
                </li>
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <p className="eyebrow">Contato</p>
              <ul className="mt-5 space-y-3 text-sm">
                {email ? (
                  <li>
                    <a href={`mailto:${email}`} className="text-soft/70 hover:text-lime">
                      {email}
                    </a>
                  </li>
                ) : null}
                {phone ? <li className="text-soft/70">{phone}</li> : null}
                {wa ? (
                  <li>
                    <a href={wa} target="_blank" rel="noopener noreferrer" className="text-soft/70 hover:text-lime">
                      WhatsApp
                    </a>
                  </li>
                ) : null}
                {address ? <li className="text-soft/70">{address}</li> : null}
                <li>
                  <a href={siteConfig.url} className="text-soft/70 hover:text-lime">
                    {siteConfig.url.replace(/^https?:\/\//, "")}
                  </a>
                </li>
              </ul>
              {socials.length ? (
                <>
                  <p className="eyebrow mt-10">Redes sociais</p>
                  <ul className="mt-5 space-y-3 text-sm">
                    {socials.map(([k, url]) => (
                      <li key={k}>
                        <a href={url} target="_blank" rel="noopener noreferrer" className="text-soft/70 hover:text-lime">
                          {socialLabels[k] ?? k}
                        </a>
                      </li>
                    ))}
                  </ul>
                </>
              ) : null}
            </div>
          </nav>
        </div>

        {/* Assinatura em grande escala */}
        <svg viewBox={WORDMARK_VIEWBOX} aria-hidden className="mt-20 w-full md:mt-28">
          <path d={WORDMARK_LETTERS} fill="none" stroke="rgb(245 245 240 / 0.14)" strokeWidth="1" vectorEffect="non-scaling-stroke" fillRule="evenodd" />
          <path d={WORDMARK_DOT} className="fill-lime" />
        </svg>

        <div className="mt-8 flex flex-col gap-3 border-t border-line py-8 text-xs text-graphite sm:flex-row sm:items-center sm:justify-between">
          <p>
            <span className="text-soft/80">{siteConfig.legalName}.</span> {siteConfig.slogan} © {siteConfig.copyrightYear}
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacidade" className="hover:text-lime">
              Política de privacidade
            </Link>
            <a href={onHome ? "#topo" : "#"} className="hover:text-lime">
              Voltar ao topo ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
