import Link from "next/link";
import type { ReactNode } from "react";

/**
 * Reference button: solid black block, no radius. On hover a black cover
 * slides up out of the box (500 ms ease) revealing the white base while the
 * label turns black (200 ms) — reference `a-16`/`a-17`.
 */
export function Button({ href, children, className = "", block = false, light = false }: { href: string; children: ReactNode; className?: string; block?: boolean; light?: boolean }) {
  if (light)
    return (
      <Link href={href} className={`kp-press inline-flex h-14 min-w-[150px] items-center justify-center bg-white px-8 text-[17px] leading-[26px] text-ink transition-colors duration-300 hover:bg-white/85 ${className}`}>
        {children}
      </Link>
    );
  return (
    <Link
      href={href}
      className={`kp-press group relative inline-flex h-14 min-w-[150px] items-center justify-center overflow-hidden bg-white px-8 text-[17px] leading-[26px] text-white transition-colors duration-200 ease-[ease] hover:text-ink ${block ? "w-full" : ""} ${className}`}
    >
      <span aria-hidden className="absolute inset-0 bg-ink transition-transform duration-500 ease-[ease] group-hover:-translate-y-full" />
      <span className="relative z-[1]">{children}</span>
    </Link>
  );
}
