import { Globe, Inbox, MessageCircle, Phone, type LucideIcon } from "lucide-react";

import { BrandIcon, Mark, providerGlyph, ServiceIcon, type LogoName } from "@/components/brand-icon";
import type { BrandName } from "@/lib/brand-glyphs";
import { asset } from "@/lib/site";

/** Where a mark comes from: the full-colour set, the console's glyphs, a provider glyph, a file in /logos/rivals or a plain icon. */
export type MarkSource =
  | { logo: LogoName }
  | { brand: BrandName }
  | { provider: string }
  | { file: string }
  | { icon: LucideIcon };

function Drawing({ source }: { source: MarkSource }) {
  if ("logo" in source) return <ServiceIcon name={source.logo} className="size-full" />;
  if ("brand" in source) return <BrandIcon name={source.brand} className="size-full" />;
  if ("file" in source) return <img src={asset(`/logos/rivals/${source.file}`)} width={24} height={24} alt="" loading="lazy" decoding="async" className="size-full rounded-[22%] object-contain" />;
  if ("icon" in source) return <source.icon aria-hidden className="size-full" strokeWidth={2} />;
  return <Mark glyph={providerGlyph(source.provider)} className="size-full" />;
}

/** One mark at any size, whatever set it is drawn from. Decorative: the name stands next to it. */
export function BrandMark({ source, size }: { source: MarkSource; size: number | string }) {
  return (
    <span aria-hidden className="block flex-none" style={{ width: size, height: size }}>
      <Drawing source={source} />
    </span>
  );
}

export const CHANNELS: readonly { name: string; mark: MarkSource }[] = [
  { name: "Slack", mark: { logo: "slack" } },
  { name: "Teams", mark: { logo: "teams" } },
  { name: "Telegram", mark: { logo: "telegram" } },
  { name: "Mattermost", mark: { logo: "mattermost" } },
  { name: "Email", mark: { icon: Inbox } },
  { name: "Phone calls", mark: { icon: Phone } },
  { name: "WhatsApp", mark: { icon: MessageCircle } },
  { name: "Your website", mark: { icon: Globe } },
];
