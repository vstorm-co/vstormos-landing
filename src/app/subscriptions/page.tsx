import { Moved, movedMetadata } from "@/components/pages/moved";

const TO = "/cloud/#models";

export const metadata = movedMetadata("Use the AI plans you already pay for", TO);

export default function SubscriptionsMoved() {
  return <Moved to={TO} label="See the AI plans" />;
}
