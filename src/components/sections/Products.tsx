"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { products, productIcons, type ProductKey } from "@/content/home";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ProductGraphic } from "@/components/graphics/ProductGraphics";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const layout: Record<ProductKey, string> = {
  web: "md:col-span-6 lg:col-span-7 lg:row-span-2",
  care: "md:col-span-3 lg:col-span-5",
  ai: "md:col-span-3 lg:col-span-5",
  flow: "md:col-span-6 lg:col-span-6",
  hub: "md:col-span-6 lg:col-span-6",
};

function ProductName({ name }: { name: string }) {
  const [a, b] = name.split(".");
  return (
    <span>
      {a}
      <span className="text-lime">.</span>
      {b}
    </span>
  );
}

function ProductCard({ p, index }: { p: (typeof products)[number]; index: number }) {
  const [active, setActive] = useState(false);
  const Icon = productIcons[p.key];
  const isHub = p.status === "em-desenvolvimento";
  const big = p.key === "web";

  return (
    <motion.article
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: (index % 3) * 0.08 }}
      onMouseEnter={() => setActive(true)}
      onMouseLeave={() => setActive(false)}
      onFocus={() => setActive(true)}
      onBlur={() => setActive(false)}
      tabIndex={0}
      aria-labelledby={`prod-${p.key}`}
      className={`group relative flex flex-col overflow-hidden border border-line bg-carbon-2 outline-none transition-colors duration-500 hover:border-line-strong focus-visible:border-lime ${
        isHub ? "border-dashed" : ""
      } ${layout[p.key]}`}
    >
      {/* cantoneiras em verde-limão no hover */}
      <span
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 h-5 w-5 border-l border-t border-lime opacity-0 transition-all duration-500 group-hover:opacity-100 group-focus-visible:opacity-100"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute bottom-0 right-0 h-5 w-5 border-b border-r border-lime opacity-0 transition-all duration-500 group-hover:opacity-100 group-focus-visible:opacity-100"
      />

      <div className="flex items-start justify-between p-6 md:p-8">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center border border-line-strong text-lime transition-colors duration-500 group-hover:border-lime">
            <Icon className="h-[18px] w-[18px]" strokeWidth={1.5} aria-hidden />
          </span>
          <span className="font-display text-xs uppercase tracking-[0.18em] text-graphite">0{index + 1}</span>
        </div>
        {isHub ? (
          <span className="border border-lime/40 px-2.5 py-1 font-display text-[0.6875rem] uppercase tracking-[0.14em] text-lime">
            Em desenvolvimento
          </span>
        ) : big ? null : (
          <span className="text-right text-xs text-graphite">{p.model}</span>
        )}
      </div>

      <div
        className={`relative mx-6 border-y border-line md:mx-8 ${
          big ? "h-52 sm:h-64 lg:h-auto lg:flex-1 lg:min-h-72" : "h-40 sm:h-44"
        }`}
      >
        <div className="absolute inset-0 p-4">
          <ProductGraphic product={p.key} active={active} />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6 md:p-8">
        <h3
          id={`prod-${p.key}`}
          className={`font-display font-bold tracking-[-0.035em] ${big ? "text-[clamp(2.25rem,5vw,3.75rem)]" : "text-[clamp(1.875rem,3.4vw,2.5rem)]"} leading-none`}
        >
          <ProductName name={p.name} />
        </h3>
        <p className="mt-4 text-lg font-medium tracking-[-0.01em] text-soft">{p.headline}</p>
        <p className="mt-2 max-w-[48ch] leading-relaxed text-graphite">{p.text}</p>
        <ul className="mt-6 flex flex-wrap gap-2" aria-label={`Recursos do ${p.name}`}>
          {p.features.map((f) => (
            <li key={f} className="border border-line px-3 py-1.5 text-xs text-soft/70">
              {f}
            </li>
          ))}
        </ul>
        {big ? (
          <p className="mt-auto pt-8 text-sm text-soft/80">
            <span className="mr-2 inline-block h-1.5 w-1.5 bg-lime align-middle" aria-hidden />
            {p.model}
          </p>
        ) : null}
        {(p.key === "ai" || p.key === "flow") && (
          <Link href={`/demos/modus-${p.key}`} className="mt-6 inline-flex min-h-11 items-center gap-2 self-start border-b border-lime font-display text-sm text-lime hover:text-soft">
            Explorar demonstração <ArrowUpRight size={16} aria-hidden />
          </Link>
        )}
      </div>
    </motion.article>
  );
}

export function Products() {
  return (
    <section id="produtos" className="relative border-t border-line py-24 md:py-36" aria-labelledby="produtos-title">
      <div className="container-x">
        <SectionHeader
          index="02"
          label="Produtos"
          title={
            <span id="produtos-title">
              Cinco frentes. <span className="text-graphite">Um mesmo sistema.</span>
            </span>
          }
          intro="Cada produto Modus resolve uma parte da operação. Juntos, formam uma base digital completa para sua empresa crescer."
        />
        <div className="mt-16 grid gap-4 md:mt-24 md:grid-cols-6 lg:grid-cols-12">
          {products.map((p, i) => (
            <ProductCard key={p.key} p={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
