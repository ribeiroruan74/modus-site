"use client";

import { useState } from "react";
import { products, productIcons, type Product } from "@/content/home";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { ProductGraphic } from "@/components/graphics/ProductGraphics";

const layout: Record<Product["key"], string> = {
  web: "lg:col-span-7",
  ai: "lg:col-span-5",
  flow: "lg:col-span-5",
  care: "lg:col-span-7",
};

function ProductCard({ p, i }: { p: Product; i: number }) {
  const [active, setActive] = useState(false);
  const Icon = productIcons[p.key];
  const [brand, suffix] = p.name.split(".");
  return (
    <Reveal delay={(i % 2) * 0.08} className={`min-w-0 ${layout[p.key]}`}>
      <article
        onPointerEnter={() => setActive(true)}
        onPointerLeave={() => setActive(false)}
        onFocus={() => setActive(true)}
        onBlur={() => setActive(false)}
        className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-carbon-2/60 transition-[border-color,background-color] duration-500 hover:border-line-strong hover:bg-carbon-2"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-lime/0 blur-3xl transition-colors duration-700 group-hover:bg-lime/10"
        />
        <div className="flex items-center justify-between px-7 pt-7 md:px-9 md:pt-9">
          <h3 className="font-display text-2xl font-bold tracking-[-0.04em] md:text-3xl">
            {brand}
            <span className="text-lime">.</span>
            {suffix}
          </h3>
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-line-strong text-soft/70 transition-colors duration-500 group-hover:border-lime group-hover:text-lime">
            <Icon className="h-4 w-4" aria-hidden />
          </span>
        </div>
        <div className="relative mx-7 mt-6 aspect-[16/9] md:mx-9">
          {/* SVG fora do fluxo: evita que o Safari use o tamanho intrínseco dele no layout */}
          <div className="absolute inset-0">
            <ProductGraphic product={p.key} active={active} />
          </div>
        </div>
        <div className="mt-auto grid grid-cols-1 gap-5 px-7 pb-7 pt-6 md:px-9 md:pb-9">
          <div>
            <p className="font-display text-xl font-medium tracking-[-0.02em] text-soft">{p.headline}</p>
            <p className="mt-2 max-w-[52ch] text-sm leading-relaxed text-graphite md:text-base">{p.text}</p>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
            <ul className="flex flex-wrap gap-2">
              {p.features.map((f) => (
                <li key={f} className="rounded-full border border-line px-3 py-1 text-xs text-soft/70">
                  {f}
                </li>
              ))}
            </ul>
            <span className="text-xs text-graphite">{p.model}</span>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export function Products() {
  return (
    <section id="produtos" aria-labelledby="produtos-title" className="relative py-24 md:py-36">
      <div className="container-x">
        <SectionHeader
          id="produtos-title"
          index="02"
          label="Produtos"
          title="Produtos Modus."
          intro="Cada frente da Modus vira um produto com escopo claro. Você começa pelo que faz mais sentido agora e evolui quando precisar."
        />
        <div className="mt-14 grid grid-cols-1 gap-4 md:mt-20 lg:grid-cols-12 lg:gap-5">
          {products.map((p, i) => (
            <ProductCard key={p.key} p={p} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
