"use client";

import Link from "next/link";
import { useRef, type ReactNode, type MouseEvent } from "react";
import { gsap } from "@/lib/gsap";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "solid" | "outline" | "light";
  className?: string;
  onClick?: (e: MouseEvent<HTMLAnchorElement>) => void;
  external?: boolean;
};

const styles = {
  solid: "bg-ink text-paper",
  outline: "border border-current text-current",
  light: "bg-paper text-ink",
};

/**
 * Magnetic pill button: the shell follows the cursor, the label follows
 * a bit further (parallax), and a fill sweeps up from below on hover.
 */
export function MagneticButton({ href, children, variant = "solid", className = "", onClick, external }: Props) {
  const ref = useRef<HTMLAnchorElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  const move = (e: MouseEvent<HTMLAnchorElement>) => {
    const el = ref.current;
    if (!el || window.matchMedia("(hover: none)").matches) return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - (r.left + r.width / 2);
    const y = e.clientY - (r.top + r.height / 2);
    gsap.to(el, { x: x * 0.28, y: y * 0.38, duration: 0.5, ease: "power3.out" });
    gsap.to(label.current, { x: x * 0.14, y: y * 0.2, duration: 0.5, ease: "power3.out" });
  };
  const leave = () => {
    gsap.to([ref.current, label.current], { x: 0, y: 0, duration: 0.9, ease: "elastic.out(1, 0.35)" });
  };

  const cls = `group relative inline-flex h-14 items-center justify-center overflow-hidden rounded-full px-8 text-[15px] font-semibold tracking-tight will-change-transform ${styles[variant]} ${className}`;
  const inner = (
    <>
      <span
        aria-hidden
        className={`absolute inset-0 translate-y-[101%] rounded-full transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:translate-y-0 ${
          variant === "solid" ? "bg-brand" : variant === "light" ? "bg-gold" : "bg-ink"
        }`}
      />
      <span
        ref={label}
        className={`relative z-10 flex items-center gap-3 ${variant === "outline" ? "group-hover:text-paper" : ""} transition-colors duration-300`}
      >
        {children}
        <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden className="transition-transform duration-500 group-hover:translate-x-1 group-hover:-rotate-45">
          <path d="M1 7h12M8 2l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      </span>
    </>
  );

  if (external || href.startsWith("mailto:") || href.startsWith("tel:")) {
    return (
      <a ref={ref} href={href} className={cls} onMouseMove={move} onMouseLeave={leave} onClick={onClick}>
        {inner}
      </a>
    );
  }
  return (
    <Link ref={ref} href={href} className={cls} onMouseMove={move} onMouseLeave={leave} onClick={onClick}>
      {inner}
    </Link>
  );
}
