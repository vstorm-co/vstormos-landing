import { Moved, movedMetadata } from "@/components/pages/moved";

const TO = "/product/#use-cases";

export const metadata = movedMetadata("Use cases", TO);

export default function UseCasesMoved() {
  return <Moved to={TO} label="See the use cases" />;
}
