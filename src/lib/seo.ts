import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

/** Metadados das páginas de demonstração (canonical e compartilhamento próprios). */
export function demoMetadata({ path, title, description }: { path: string; title: string; description: string }): Metadata {
  const full = `${title} | ${siteConfig.legalName}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", locale: siteConfig.locale, url: path, siteName: siteConfig.legalName, title: full, description },
    twitter: { card: "summary_large_image", title: full, description },
  };
}
