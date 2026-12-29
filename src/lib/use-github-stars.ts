"use client";

import { useEffect, useState } from "react";

import { STARS_AT_BUILD } from "@/lib/contributors.generated";

const REPO_API = "https://api.github.com/repos/vstorm-co/agenticos";

/** One request per page load, shared by every place that shows the count. */
let request: Promise<number> | undefined;

async function fetchStars(): Promise<number> {
  try {
    const response = await fetch(REPO_API);
    if (!response.ok) return STARS_AT_BUILD;
    const body: unknown = await response.json();
    if (typeof body === "object" && body !== null && "stargazers_count" in body && typeof body.stargazers_count === "number") {
      return body.stargazers_count;
    }
    return STARS_AT_BUILD;
  } catch {
    // Offline or blocked: keep the last recorded figure, as the hook promises.
    return STARS_AT_BUILD;
  }
}

/**
 * The repository's star count, formatted: the figure recorded at build time,
 * refreshed from GitHub in the browser. If GitHub refuses (rate limit) the
 * recorded figure stays, which is the last real number rather than a guess.
 */
export function useGithubStars(): string {
  const [stars, setStars] = useState<number>(STARS_AT_BUILD);

  useEffect(() => {
    let mounted = true;
    request ??= fetchStars();
    void request.then((count) => {
      if (mounted) setStars(count);
    });
    return () => {
      mounted = false;
    };
  }, []);

  return stars.toLocaleString("en-US");
}
