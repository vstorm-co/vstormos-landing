import { ServiceIcon, type LogoName } from "@/components/brand-icon";
import { linkProps } from "@/components/shared/links";
import { BrandMark, CHANNELS } from "@/components/shared/mark";
import { Section } from "@/components/shared/section";
import { links } from "@/content";
import { asset } from "@/lib/site";

const DOWNLOADS: readonly { logo: LogoName; name: string; href: string }[] = [
  { logo: "apple", name: "Mac", href: links.downloads },
  { logo: "windows", name: "Windows", href: links.downloads },
  { logo: "linux", name: "Linux", href: links.downloads },
  { logo: "apple", name: "iPhone", href: links.appStore },
];

export function Everywhere() {
  return (
    <Section title="Same agent, wherever you are.">
      <div className="bento">
        <div className="card span-5 px-[18px] pt-[26px] desk:row-span-2 desk:h-[640px] desk:px-[34px] desk:pt-10" style={{ background: "#5fe0b4" }}>
          <h3 className="heading">On your phone</h3>
          <p className="mb-[26px] mt-[7px] text-[16.5px] leading-snug">Approve, ask or call from the iPhone app.</p>
          <div className="mx-auto -mb-[70px] max-h-[440px] w-[240px] rounded-[44px] bg-ink p-2 desk:-mb-[150px] desk:max-h-none desk:w-[300px]">
            <img src={asset("/screens/phone.jpg")} alt="AgenticOS chat on a phone" width={520} height={1125} loading="lazy" className="block h-auto w-full rounded-[37px]" />
          </div>
        </div>
        <div className="card span-7 px-[18px] py-[22px] desk:p-8">
          <h3 className="heading">In your chat apps</h3>
          <p className="mb-5 mt-[7px] text-[16.5px] text-body">One agent, the same rules everywhere it answers.</p>
          <ul className="flex flex-wrap gap-[9px]">
            {CHANNELS.map((channel) => (
              <li key={channel.name} className="tag text-[16.5px]">
                <BrandMark source={channel.mark} size={21} />
                {channel.name}
              </li>
            ))}
          </ul>
        </div>
        <div className="card span-7 justify-center px-[18px] py-[22px] desk:p-8" style={{ background: "#bbd1ff" }}>
          <h3 className="heading">On your computer</h3>
          <p className="mb-5 mt-[7px] text-[16.5px]">The desktop app can work with folders you choose.</p>
          <div className="grid grid-cols-2 gap-[9px] desk:flex">
            {DOWNLOADS.map((download) => (
              <a key={download.name} {...linkProps(download.href)} className="btn btn-white !px-[18px]">
                <ServiceIcon name={download.logo} className="size-5" />
                {download.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
