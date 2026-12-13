"use client";

import { Play, X } from "lucide-react";
import { useRef, useState } from "react";
import { asset } from "@/lib/site";

/** Keep the film out of the landing page's network requests until someone presses play. */
export function LaunchFilm() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [watching, setWatching] = useState(false);

  return (
    <>
      <button
        type="button"
        className="launch-watch"
        aria-haspopup="dialog"
        onClick={() => {
          dialog.current?.showModal();
          setWatching(true);
        }}
      >
        <Play aria-hidden size={15} fill="currentColor" />
        Watch the film
        <span>1:41</span>
      </button>
      <dialog
        ref={dialog}
        className="launch-viewer"
        aria-label="AgenticOS — After Hours"
        data-lenis-prevent
        onClose={() => setWatching(false)}
        onClick={(event) => {
          if (event.currentTarget === event.target) dialog.current?.close();
        }}
      >
        {watching && (
          <video
            controls
            autoPlay
            playsInline
            src={asset("/launch/after-hours.mp4")}
          >
            <track
              kind="captions"
              src={asset("/launch/after-hours.en.vtt")}
              srcLang="en"
              label="English"
            />
            <track
              kind="subtitles"
              src={asset("/launch/after-hours.pl.vtt")}
              srcLang="pl"
              label="Polski"
            />
          </video>
        )}
        <button
          type="button"
          aria-label="Close film"
          onClick={() => dialog.current?.close()}
        >
          <X size={21} />
        </button>
      </dialog>
    </>
  );
}
