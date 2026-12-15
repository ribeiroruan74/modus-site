import { siteConfig } from "@/config/site";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { Hero } from "@/components/sections/Hero";
import { Intro } from "@/components/sections/Intro";
import { Solutions } from "@/components/sections/Solutions";
import { Demos } from "@/components/sections/Demos";
import { Projects } from "@/components/sections/Projects";
import { Process } from "@/components/sections/Process";
import { Discovery } from "@/components/sections/Discovery";
import { About } from "@/components/sections/About";
import { FinalCta } from "@/components/sections/FinalCta";
import { areas } from "@/content/home";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteConfig.legalName,
  alternateName: siteConfig.name,
  slogan: siteConfig.slogan,
  description: siteConfig.description,
  url: siteConfig.url,
  logo: `${siteConfig.url}/icon.svg`,
  knowsAbout: areas.map((a) => a.name),
  ...(siteConfig.contact.email ? { email: siteConfig.contact.email } : {}),
  ...(siteConfig.contact.whatsapp ? { telephone: `+${siteConfig.contact.whatsapp}` } : {}),
  ...(Object.values(siteConfig.social).some(Boolean)
    ? { sameAs: Object.values(siteConfig.social).filter(Boolean) }
    : {}),
};

export default function Home() {
  return (
    <>
      <Header />
      <main id="conteudo">
        <Hero />
        <Intro />
        <Solutions />
        <Demos />
        <Projects />
        <Process />
        <Discovery />
        <About />
        <FinalCta />
      </main>
      <Footer />
      <WhatsAppFloat />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
