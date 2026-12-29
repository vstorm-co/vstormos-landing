import { asset } from "@/lib/site";

/** Standalone mark for compact, labelled UI. Agents keep their own avatars. */
export function LogoMark({ className }: { className?: string }) {
  return <img src={asset("/logo.svg")} width={256} height={256} className={className} alt="" />;
}

/** The A is part of the outlined wordmark. Keep one accessible name for the entire image. */
export function Logo({ tone = "dark", className = "h-7 w-auto", lazy = false }: { tone?: "dark" | "light"; className?: string; lazy?: boolean }) {
  return (
    <img
      src={asset(tone === "light" ? "/agenticos-on-dark.svg" : "/agenticos.svg")}
      width={1483}
      height={302}
      alt="AgenticOS"
      loading={lazy ? "lazy" : undefined}
      className={className}
    />
  );
}
