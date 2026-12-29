"use client";

import { useGithubStars } from "@/lib/use-github-stars";

/** The live star count as text, for sections rendered on the server. */
export function StarCount() {
  return <>{useGithubStars()}</>;
}
