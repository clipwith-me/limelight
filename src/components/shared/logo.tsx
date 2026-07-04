import { cn } from "@/lib/utils";

interface LogoProps {
  variant?: "full" | "icon";
  theme?: "dark" | "light";
  className?: string;
}

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={cn("h-10 w-10", className)}
      role="img"
      aria-label="Limelight Energy PS mark"
    >
      <defs>
        <linearGradient id="logo-ring" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1f3f8f" />
          <stop offset="100%" stopColor="#1fa393" />
        </linearGradient>
        <linearGradient id="logo-diamond" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#152c5c" />
          <stop offset="100%" stopColor="#1fa393" />
        </linearGradient>
      </defs>
      <circle cx="32" cy="32" r="31" fill="url(#logo-ring)" />
      <circle cx="32" cy="32" r="24.5" fill="white" />
      <rect
        x="18"
        y="18"
        width="28"
        height="28"
        rx="4"
        transform="rotate(45 32 32)"
        fill="none"
        stroke="url(#logo-diamond)"
        strokeWidth="3"
      />
      <rect x="24" y="30" width="3.4" height="12" rx="1.2" fill="#c9a13b" />
      <rect x="30.3" y="25" width="3.4" height="17" rx="1.2" fill="#1f3f8f" />
      <rect x="36.6" y="21" width="3.4" height="21" rx="1.2" fill="#1fa393" />
      <circle cx="24" cy="26" r="2.6" fill="#c9a13b" />
    </svg>
  );
}

export function Logo({ variant = "full", theme = "dark", className }: LogoProps) {
  const textColor = theme === "light" ? "text-white" : "text-charcoal";
  const subColor = theme === "light" ? "text-white/70" : "text-charcoal-light";

  if (variant === "icon") {
    return <LogoMark className={className} />;
  }

  return (
    <div className={cn("flex items-center gap-3", className)}>
      <LogoMark />
      <div className="flex flex-col leading-none">
        <span className={cn("font-display text-lg font-bold tracking-tight", textColor)}>
          Limelight <span className="text-teal-500">Energy PS</span>
        </span>
        <span className={cn("text-[11px] font-medium italic tracking-wide", subColor)}>
          Bringing Thoughts to Realities
        </span>
      </div>
    </div>
  );
}
