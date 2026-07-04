import { LogoMark } from "@/components/shared/logo";

export default function Loading() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <LogoMark className="h-14 w-14 animate-pulse" />
    </div>
  );
}
