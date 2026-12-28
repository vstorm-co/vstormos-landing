import { LiveBrowser, PhoneCall, TeamChat } from "@/components/shared/fragments";
import { MemoryAsk } from "@/components/shared/interactive-fragments";
import { SceneCard, Section } from "@/components/shared/section";

export function Teamwork() {
  return (
    <Section title="People and agents, in one place." lead="Give the work to an agent, watch it happen and step in whenever you like.">
      <div className="bento">
        <SceneCard span="span-7" title="Work in the same chat" body="Mention an agent and it joins in, with the same files and the same history as your team.">
          <TeamChat />
        </SceneCard>
        <SceneCard span="span-5" title="Or just call them" body="Talk it through out loud while you walk, drive or cook." color="#ff9fc6">
          <PhoneCall />
        </SceneCard>
        <SceneCard span="span-5" title="Say it once" body="Your agents remember how your company works." color="#ffc24b">
          <MemoryAsk />
        </SceneCard>
        <SceneCard span="span-7" title="Let them use the web" body="An agent opens a real browser and clicks through for you. Take the wheel at any moment." color="#bbd1ff">
          <LiveBrowser />
        </SceneCard>
      </div>
    </Section>
  );
}
