import { siteConfig, whatsappHref } from "@/config/site";
import { products } from "@/content/home";
import { Logo } from "@/components/brand/Logo";
import { ModusPattern } from "@/components/graphics/ModusPattern";

const socialLabels: Record<string, string> = {
  instagram: "Instagram",
  linkedin: "LinkedIn",
  youtube: "YouTube",
  github: "GitHub",
};

export function Footer() {
  const socials = Object.entries(siteConfig.social).filter(([, url]) => Boolean(url));
  const wa = whatsappHref();
  const { email, phone, address } = siteConfig.contact;

  return (
    <footer className="relative border-t border-line pt-20 md:pt-28" aria-labelledby="footer-title">
      <h2 id="footer-title" className="sr-only">
        Rodapé
      </h2>
      <div className="container-x">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logo size={34} />
            <p className="mt-6 max-w-[28ch] font-display text-2xl font-medium leading-tight tracking-[-0.03em] text-soft/90">
              {siteConfig.slogan}
            </p>
            <p className="mt-4 max-w-[38ch] text-sm leading-relaxed text-graphite">{siteConfig.tagline}</p>
          </div>

          <nav aria-label="Rodapé" className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-7">
            <div>
              <p className="eyebrow">Navegação</p>
              <ul className="mt-5 space-y-3 text-sm">
                {siteConfig.nav.map((n) => (
                  <li key={n.href}>
                    <a href={n.href} className="text-soft/70 transition-colors hover:text-lime">
                      {n.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="eyebrow">Produtos</p>
              <ul className="mt-5 space-y-3 text-sm">
                {products.map((p) => (
                  <li key={p.key}>
                    <a href={p.key === "ai" || p.key === "flow" ? `/demos/modus-${p.key}` : "#produtos"} className="font-display text-soft/70 transition-colors hover:text-lime">
                      {p.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <p className="eyebrow">Contato</p>
              <ul className="mt-5 space-y-3 text-sm">
                {email ? (
                  <li>
                    <a href={`mailto:${email}`} className="text-soft/70 hover:text-lime">{email}</a>
                  </li>
                ) : null}
                {phone ? <li className="text-soft/70">{phone}</li> : null}
                {wa ? (
                  <li>
                    <a href={wa} target="_blank" rel="noopener noreferrer" className="text-soft/70 hover:text-lime">WhatsApp</a>
                  </li>
                ) : null}
                {address ? <li className="text-soft/70">{address}</li> : null}
                <li>
                  <a href="#contato" className="text-soft/70 hover:text-lime">Solicitar proposta</a>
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

        <ModusPattern count={14} filled={[3, 10]} className="mt-20 h-auto w-full text-graphite/40 md:mt-28" />

        <div className="flex flex-col gap-3 border-t border-line py-8 text-xs text-graphite sm:flex-row sm:items-center sm:justify-between">
          <p>© {siteConfig.copyrightYear} Modus. Todos os direitos reservados.</p>
          <a href="#topo" className="hover:text-lime">Voltar ao topo ↑</a>
        </div>
      </div>
    </footer>
  );
}
