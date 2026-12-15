import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { siteConfig, whatsappHref } from "@/config/site";
import { Logo } from "@/components/brand/Logo";
import { Footer } from "@/components/layout/Footer";
import { PRIVACY_VERSION } from "@/lib/discovery";

export const metadata: Metadata = {
  title: "Política de privacidade",
  description: "Como a MODUS SOLUTIONS trata os dados enviados pelo site, em conformidade com a LGPD.",
  alternates: { canonical: "/privacidade" },
};

const updated = new Date(`${PRIVACY_VERSION}T12:00:00Z`).toLocaleDateString("pt-BR", { day: "2-digit", month: "long", year: "numeric" });

export default function PrivacyPage() {
  const wa = whatsappHref();
  const { email, phone } = siteConfig.contact;
  return (
    <>
      <header className="border-b border-line">
        <div className="container-x flex h-20 items-center justify-between">
          <Link href="/" aria-label="Modus, voltar ao início">
            <Logo size={24} />
          </Link>
          <Link href="/" className="inline-flex items-center gap-2 text-sm text-soft/70 hover:text-lime">
            <ArrowLeft className="h-4 w-4" aria-hidden /> Voltar ao site
          </Link>
        </div>
      </header>
      <main id="conteudo" className="container-x py-16 md:py-24">
        <article className="mx-auto max-w-3xl">
          <p className="eyebrow">LGPD · Lei nº 13.709/2018</p>
          <h1 className="mt-6 text-[clamp(2.4rem,6vw,4.5rem)] font-medium leading-[1] tracking-[-0.05em]">Política de privacidade</h1>
          <p className="mt-6 text-sm text-graphite">Última atualização: {updated}</p>

          <div className="mt-12 space-y-10 leading-relaxed text-soft/80 [&_h2]:mb-4 [&_h2]:text-2xl [&_h2]:font-medium [&_h2]:tracking-[-0.03em] [&_h2]:text-soft [&_li]:ml-5 [&_li]:list-disc [&_li]:pl-1 [&_ul]:space-y-2">
            <section>
              <h2>Quem somos</h2>
              <p>
                Este site é da {siteConfig.legalName}, empresa de soluções tecnológicas. Esta política explica quais dados
                coletamos pelo site, por que coletamos e quais são os seus direitos.
              </p>
            </section>

            <section>
              <h2>Quais dados coletamos</h2>
              <p>Quando você preenche o Project Discovery, recebemos:</p>
              <ul className="mt-4">
                <li>área de interesse, principal desafio e detalhes que você escolher contar;</li>
                <li>nome, segmento e porte da empresa;</li>
                <li>nome do responsável, e-mail profissional e, se informados, WhatsApp e site da empresa;</li>
                <li>data do envio, página de origem e parâmetros de campanha da URL (como utm_source), quando existirem;</li>
                <li>registro do seu consentimento e da versão desta política.</li>
              </ul>
              <p className="mt-4">
                Não pedimos dados sensíveis. Por favor, não inclua informações pessoais de terceiros nos campos abertos.
              </p>
            </section>

            <section>
              <h2>Para que usamos</h2>
              <ul>
                <li>entender a necessidade da sua empresa e avaliar como podemos ajudar;</li>
                <li>entrar em contato sobre o projeto que você descreveu;</li>
                <li>organizar internamente as solicitações comerciais recebidas.</li>
              </ul>
              <p className="mt-4">
                Não enviamos mensagens de marketing automáticas e não vendemos nem cedemos seus dados. A base legal é o seu
                consentimento e os procedimentos preliminares relacionados a um possível contrato, pedidos por você (art. 7º,
                I e V, da LGPD).
              </p>
            </section>

            <section>
              <h2>Onde os dados ficam</h2>
              <p>
                Os dados são armazenados em banco de dados com acesso restrito à equipe da Modus e podem ser encaminhados às
                ferramentas internas de atendimento comercial. Usamos fornecedores de infraestrutura (hospedagem do site e
                banco de dados) que podem processar dados fora do Brasil, com medidas de segurança adequadas.
              </p>
            </section>

            <section>
              <h2>Por quanto tempo</h2>
              <p>
                Mantemos os dados enquanto forem necessários para responder à sua solicitação e conduzir a conversa
                comercial. Sem relacionamento ativo, revisamos os registros em até 12 meses e eliminamos o que não for mais
                necessário, salvo obrigação legal.
              </p>
            </section>

            <section>
              <h2>Seus direitos</h2>
              <p>
                Você pode pedir a qualquer momento: confirmação de que tratamos seus dados, acesso, correção, eliminação,
                informação sobre compartilhamento e revogação do consentimento. A revogação não afeta o que foi feito antes
                dela.
              </p>
            </section>

            <section>
              <h2>Como falar conosco</h2>
              <p>
                Para exercer seus direitos ou tirar dúvidas sobre privacidade, fale com a {siteConfig.legalName}
                {email ? (
                  <>
                    {" "}pelo e-mail <a className="text-lime hover:underline" href={`mailto:${email}`}>{email}</a>
                  </>
                ) : null}
                {wa ? (
                  <>
                    {email ? " ou" : ""} pelo{" "}
                    <a className="text-lime hover:underline" href={wa} target="_blank" rel="noopener noreferrer">
                      WhatsApp {phone}
                    </a>
                  </>
                ) : null}
                .
              </p>
            </section>

            <section>
              <h2>Cookies</h2>
              <p>
                Este site não usa cookies de publicidade nem ferramentas de rastreamento de terceiros. Se isso mudar, esta
                política será atualizada antes.
              </p>
            </section>
          </div>
        </article>
      </main>
      <Footer onHome={false} />
    </>
  );
}
