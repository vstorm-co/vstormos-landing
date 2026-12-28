import { McpClients } from "@/components/mcp-clients";
import { Reveal } from "@/components/ui";

/** AgenticOS as a server for the coding assistants a developer already uses. */
export function McpServer() {
  return (
    <section id="mcp-server" className="bg-paper px-5 pb-24 md:px-8 md:pb-32">
      <div className="mx-auto max-w-[1240px]">
        <Reveal>
          <div className="connect-mcp relative grid gap-8 overflow-hidden rounded-[36px] p-6 text-white md:p-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-12">
            <div className="min-w-0">
              <p className="crew-kicker text-blob">AgenticOS is an MCP server too</p>
              <h2 className="display-tight mt-4 text-balance text-[clamp(1.6rem,2.6vw,2.3rem)] font-medium">
                Work in AgenticOS from Claude Code, Codex or Cursor
              </h2>
              <p className="mt-4 text-pretty text-[15.5px] leading-relaxed text-white/70">
                Add it with one command. Your coding assistant can run agents, read their runs and costs, and
                fill knowledge bases, within what you allowed.
              </p>
            </div>
            <div className="min-w-0">
              <McpClients />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
