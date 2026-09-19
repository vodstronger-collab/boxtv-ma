import Link from "next/link";
import { PATHS } from "@/lib/routes";

type LogoProps = {
  className?: string;
  priority?: boolean;
  size?: "sm" | "md" | "lg";
  /** Icon only (no wordmark) */
  markOnly?: boolean;
};

const sizeMap = {
  sm: { mark: 28, text: "text-base", gap: "gap-2" },
  md: { mark: 36, text: "text-lg md:text-xl", gap: "gap-2.5" },
  lg: { mark: 52, text: "text-2xl md:text-3xl", gap: "gap-3" },
};

function DiamondMark({ size }: { size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      className="shrink-0 drop-shadow-[0_0_12px_rgba(255,255,255,0.25)]"
    >
      <defs>
        <linearGradient id="bd-top" x1="12" y1="8" x2="52" y2="28" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ffffff" />
          <stop offset="0.45" stopColor="#e4e4e7" />
          <stop offset="1" stopColor="#a1a1aa" />
        </linearGradient>
        <linearGradient id="bd-left" x1="32" y1="18" x2="8" y2="56" gradientUnits="userSpaceOnUse">
          <stop stopColor="#f4f4f5" />
          <stop offset="1" stopColor="#52525b" />
        </linearGradient>
        <linearGradient id="bd-right" x1="32" y1="18" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ffffff" />
          <stop offset="0.5" stopColor="#d4d4d8" />
          <stop offset="1" stopColor="#3f3f46" />
        </linearGradient>
        <linearGradient id="bd-bottom" x1="32" y1="28" x2="32" y2="58" gradientUnits="userSpaceOnUse">
          <stop stopColor="#e4e4e7" />
          <stop offset="1" stopColor="#18181b" />
        </linearGradient>
      </defs>
      {/* Crown */}
      <path d="M12 22 L20 10 H44 L52 22 L32 28 Z" fill="url(#bd-top)" />
      {/* Pavilion left */}
      <path d="M12 22 L32 28 L32 56 Z" fill="url(#bd-left)" />
      {/* Pavilion right */}
      <path d="M52 22 L32 28 L32 56 Z" fill="url(#bd-right)" />
      {/* Table facet highlight */}
      <path d="M20 10 L32 22 L44 10 Z" fill="url(#bd-bottom)" opacity="0.55" />
      {/* Glint */}
      <path d="M24 14 L28 20 L34 16 Z" fill="white" opacity="0.85" />
      <path
        d="M12 22 L20 10 H44 L52 22 L32 56 Z"
        stroke="rgba(255,255,255,0.45)"
        strokeWidth="1.2"
        fill="none"
      />
    </svg>
  );
}

export function Logo({
  className = "",
  size = "md",
  markOnly = false,
}: LogoProps) {
  const s = sizeMap[size];

  return (
    <Link
      href={PATHS.home}
      className={`inline-flex items-center ${s.gap} transition hover:opacity-90 ${className}`}
      aria-label="Boxtv.ma — Accueil"
    >
      <DiamondMark size={s.mark} />
      {!markOnly && (
        <span
          className={`font-display font-semibold tracking-tight text-white ${s.text}`}
        >
          Boxtv<span className="text-zinc-400">.ma</span>
        </span>
      )}
    </Link>
  );
}

export function DiamondIcon({ className = "", size = 40 }: { className?: string; size?: number }) {
  return (
    <span className={`inline-flex ${className}`}>
      <DiamondMark size={size} />
    </span>
  );
}
