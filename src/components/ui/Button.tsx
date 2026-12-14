import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

type Variant = "primary" | "outline" | "ghost";

const base =
  "group relative inline-flex min-h-12 items-center justify-center gap-3 overflow-hidden rounded-full px-6 text-[0.9375rem] font-medium tracking-[-0.01em] transition-[color,background-color,border-color,transform,box-shadow] duration-300 ease-[cubic-bezier(.16,1,.3,1)] active:scale-[0.98] select-none";

const variants: Record<Variant, string> = {
  primary:
    "bg-lime text-carbon hover:bg-soft hover:shadow-[0_0_0_6px_rgb(213_250_114/0.12)]",
  outline: "border border-line-strong bg-carbon/40 text-soft backdrop-blur-sm hover:border-lime hover:text-lime",
  ghost: "text-soft hover:text-lime px-0",
};

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  icon?: boolean;
  external?: boolean;
  ariaLabel?: string;
};

export function Button({
  href,
  children,
  variant = "primary",
  className = "",
  icon = true,
  external,
  ariaLabel,
}: Props) {
  const content = (
    <>
      <span className="relative">{children}</span>
      {icon ? (
        <span className="relative inline-block h-4 w-4 overflow-hidden" aria-hidden>
          <ArrowUpRight className="absolute inset-0 h-4 w-4 transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:-translate-y-full group-hover:translate-x-full" />
          <ArrowUpRight className="absolute inset-0 h-4 w-4 -translate-x-full translate-y-full transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-x-0 group-hover:translate-y-0" />
        </span>
      ) : null}
    </>
  );
  const cls = `${base} ${variants[variant]} ${className}`;
  if (external) {
    return (
      <a href={href} className={cls} target="_blank" rel="noopener noreferrer" aria-label={ariaLabel}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} aria-label={ariaLabel}>
      {content}
    </Link>
  );
}
