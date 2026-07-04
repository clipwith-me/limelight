import Image from "next/image";

import { cn } from "@/lib/utils";

interface LogoProps {
  variant?: "full" | "icon";
  theme?: "dark" | "light";
  className?: string;
}

export function LogoMark({ className }: { className?: string }) {
  return (
    <Image
      src="/logo-icon.png"
      alt="Limelight Energy PS mark"
      width={512}
      height={512}
      priority
      className={cn("h-10 w-10", className)}
    />
  );
}

export function Logo({ variant = "full", theme = "dark", className }: LogoProps) {
  if (variant === "icon") {
    return <LogoMark className={className} />;
  }

  return (
    <Image
      src="/logo-full.png"
      alt="Limelight Energy PS — Bringing Thoughts to Realities"
      width={1600}
      height={493}
      priority
      className={cn(
        "h-10 w-auto sm:h-11",
        theme === "light" && "drop-shadow-sm",
        className
      )}
    />
  );
}
