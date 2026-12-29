import { Scene, SceneHead } from "@/components/scenes/scene";
import { PhoneCall, TeamChat } from "@/components/shared/fragments";
import { SceneCard } from "@/components/shared/section";

export function Teamwork() {
  return (
    <>
      <section className="section">
        <div className="mx-auto max-w-[1440px]">
          <SceneHead title="People and agents, in one place." lead="Give the work to an agent, watch it happen and step in whenever you like." />
          <Scene name="office" crop={[0, 170, 1280, 590]} phone={[240, 170, 900, 590]} />
        </div>
      </section>
      <section className="section !pt-8">
        <div className="wrap">
          <div className="bento">
            <SceneCard span="span-7" title="Work in the same chat" body="Mention an agent and it joins in, with the same files and the same history as your team.">
              <TeamChat />
            </SceneCard>
            <SceneCard span="span-5" title="Or just call them" body="Talk it through out loud while you walk, drive or cook." color="#ff9fc6">
              <PhoneCall />
            </SceneCard>
          </div>
        </div>
      </section>
    </>
  );
}
