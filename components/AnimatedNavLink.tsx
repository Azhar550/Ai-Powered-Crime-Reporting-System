"use client";

import Link from "next/link";
import { ReactNode, useState } from "react";

type Ripple = {
  id: number;
  x: number;
  y: number;
  size: number;
};

interface AnimatedNavLinkProps {
  href: string;
  children: ReactNode;
  className?: string;
  onNavigate?: () => void;
}

export default function AnimatedNavLink({
  href,
  children,
  className = "",
  onNavigate,
}: AnimatedNavLinkProps) {
  const [ripples, setRipples] = useState<Ripple[]>([]);

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 1.6;
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const id = Date.now() + Math.random();

    setRipples((prev) => [...prev, { id, x, y, size }]);
    onNavigate?.();
  };

  const baseClasses =
    "relative inline-flex items-center overflow-hidden rounded-full transition-colors duration-200 group";

  const combinedClassName = [baseClasses, className].filter(Boolean).join(" ");

  return (
    <Link href={href} onClick={handleClick} className={combinedClassName}>
      <span className="relative z-10 bg-gradient-to-r from-sky-400 via-blue-500 to-sky-400 bg-clip-text text-transparent animate-gradient">
        {children}
      </span>
      <span className="pointer-events-none absolute inset-0 rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-10 bg-sky-500/20 dark:bg-white/10" />
      <span className="pointer-events-none absolute left-0 bottom-0 h-0.5 w-full origin-left scale-x-0 bg-gradient-to-r from-sky-400 to-blue-600 transition-transform duration-300 group-hover:scale-x-100" />
      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          className="pointer-events-none absolute rounded-full bg-sky-400/40 dark:bg-sky-500/25 animate-nav-ripple"
          style={{
            width: ripple.size,
            height: ripple.size,
            left: ripple.x - ripple.size / 2,
            top: ripple.y - ripple.size / 2,
          }}
          onAnimationEnd={() =>
            setRipples((prev) => prev.filter((r) => r.id !== ripple.id))
          }
        />
      ))}
    </Link>
  );
}

