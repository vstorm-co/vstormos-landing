import { Logo } from "@/components/logo";
import { Character } from "@/components/shared/character";
import { asset } from "@/lib/site";

export default function NotFound() {
  return (
    <main className="relative isolate flex min-h-svh flex-col overflow-hidden bg-[#0a0d18] text-white">
      {/* Lazy, because every page carries this one in its payload and the browser would preload both pictures there. */}
      <img src={asset("/art/sky-night.webp")} alt="" loading="lazy" className="sky -z-10" />
      <header className="px-5 py-5 desk:px-10 desk:py-8">
        <a href={asset("/")} aria-label="AgenticOS home" className="inline-block">
          <Logo tone="light" lazy />
        </a>
      </header>
      <div className="flex flex-1 flex-col items-center justify-center px-5 pb-10 text-center">
        <h1 className="display">Nobody is here.</h1>
        <p className="mt-5 text-[19px]">This page doesn’t exist, and the agents have gone to sleep.</p>
        <a href={asset("/")} className="btn btn-white btn-lg mt-8">
          Back to the start
        </a>
      </div>
      <div aria-hidden className="asleep mx-auto w-[150px] translate-y-3 desk:w-[240px]">
        <Character agent={3} />
      </div>
    </main>
  );
}
