import type { ReactNode } from "react";

/** The words on a folder and its controls beside the demo; above it on a phone. */
export function FolderLayout({ title, body, controls, children }: { title: string; body: string; controls: ReactNode; children: ReactNode }) {
  return (
    <>
      <div className="flex min-w-0 flex-col gap-2.5 desk:justify-between desk:gap-6">
        <div>
          <h3 className="text-[25px] font-semibold leading-[1.05] tracking-[-0.04em] desk:text-[clamp(34px,3.3vw,48px)]">{title}</h3>
          <p className="mt-3 hidden max-w-[360px] text-pretty text-[17.5px] leading-[1.45] text-ink/80 desk:block">{body}</p>
        </div>
        {controls}
      </div>
      <div className="folder-screen">{children}</div>
    </>
  );
}

/** Requests a visitor can pick. A row that scrolls sideways on a phone, a list on a desktop. */
export function Asks({ asks, current, onPick, label }: { asks: readonly string[]; current: number; onPick: (index: number) => void; label: string }) {
  return (
    <div role="group" aria-label={label} className="-mx-3.5 flex gap-2 overflow-x-auto px-3.5 [scrollbar-width:none] desk:mx-0 desk:flex-col desk:items-start desk:overflow-visible desk:px-0">
      {asks.map((ask, index) => (
        <button
          key={ask}
          type="button"
          aria-pressed={index === current}
          onClick={() => onPick(index)}
          className="min-h-11 flex-none rounded-[22px] rounded-br-[7px] bg-white/55 px-4 text-left text-[15px] font-medium leading-tight transition-colors duration-300 hover:bg-white/80 aria-pressed:bg-ink aria-pressed:text-white desk:min-h-[52px] desk:px-5 desk:text-[17px]"
        >
          {ask}
        </button>
      ))}
    </div>
  );
}

/** The bar on top of every demo: what it is called and who can see it. */
export function ScreenBar({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="flex min-h-[50px] flex-none items-center justify-between gap-3 border-b border-ink/[0.07] px-4 desk:min-h-[58px] desk:px-6">
      <b className="truncate text-[16px] tracking-[-0.02em] desk:text-[18px]">{title}</b>
      {children}
    </div>
  );
}

/** The answer in one sentence above a picture. */
export function Readout({ children }: { children: ReactNode }) {
  return (
    <p className="text-[17px] font-semibold leading-tight tracking-[-0.02em] desk:text-[23px]">
      {children}
    </p>
  );
}
