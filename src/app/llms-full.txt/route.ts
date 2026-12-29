import { llmsFull } from "@/lib/llms";

export const dynamic = "force-static";

export function GET(): Response {
  return new Response(llmsFull(), { headers: { "content-type": "text/plain; charset=utf-8" } });
}
