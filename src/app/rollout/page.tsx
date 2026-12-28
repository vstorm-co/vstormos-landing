import { Moved, movedMetadata } from "@/components/pages/moved";

const TO = "/cloud/#rollout";

export const metadata = movedMetadata("Rollout by Vstorm", TO);

export default function RolloutMoved() {
  return <Moved to={TO} label="See how Vstorm helps" />;
}
