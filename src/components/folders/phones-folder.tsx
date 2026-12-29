"use client";

import { FolderLayout } from "@/components/folders/folder-parts";
import { TabFolder, type FolderTab } from "@/components/folders/tab-folder";
import { FluidScene } from "@/components/scenes/fluid-scene";
import { Scene } from "@/components/scenes/scene";
import { LinkButton } from "@/components/shared/links";
import { Section } from "@/components/shared/section";
import { links } from "@/content";

const GET_APP = (
  <span className="hidden desk:block">
    <LinkButton href={links.appStore}>Get the iPhone app</LinkButton>
  </span>
);

const PHONES: readonly FolderTab[] = [
  {
    id: "phone-yes",
    label: "Say yes",
    agent: 1,
    render: () => (
      <FolderLayout title="A yes from your pocket." body="An agent asks, you approve. You don’t even open the app." controls={GET_APP}>
        <div className="relative min-h-0 flex-1 bg-[#e9e2ff]">
          <FluidScene name="island" className="absolute inset-0 h-full" />
        </div>
      </FolderLayout>
    ),
  },
  {
    id: "phone-office",
    label: "See everyone",
    agent: 3,
    render: () => (
      <FolderLayout title="The whole office in your pocket." body="There is an app for iPhone. Android uses the browser." controls={GET_APP}>
        <div className="relative min-h-0 flex-1 [container-type:size]">
          {/* The drawing has a fixed shape, so it covers the screen and its edges are cut. */}
          <Scene name="pocket" crop={[170, 20, 940, 740]} phone={[250, 175, 780, 585]} className="!absolute bottom-0 left-1/2 w-[max(100cqw,calc(var(--ratio)*100cqh))] -translate-x-1/2" />
        </div>
      </FolderLayout>
    ),
  },
];

export function PhonesFolder() {
  return (
    <Section title="Take them with you.">
      <TabFolder tabs={PHONES} label="AgenticOS on a phone" every={12000} />
    </Section>
  );
}
