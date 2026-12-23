import { useState } from "react";
import {
  SiBootstrap,
  SiCss,
  SiExpress,
  SiExpo,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiNetlify,
  SiNodedotjs,
  SiReact,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
  SiVite,
} from "react-icons/si";
import Reveal from "../../../components/Reveal";

const ICON_MAP = {
  html: SiHtml5,
  css: SiCss,
  javascript: SiJavascript,
  bootstrap: SiBootstrap,
  tailwind: SiTailwindcss,
  vite: SiVite,
  react: SiReact,
  reactnative: SiReact,
  expo: SiExpo,
  typescript: SiTypescript,
  mongodb: SiMongodb,
  express: SiExpress,
  nodejs: SiNodedotjs,
  supabase: SiSupabase,
  vercel: SiVercel,
  netlify: SiNetlify,
};

export default function ToolkitItem({ item, index }) {
  const [isHovered, setIsHovered] = useState(false);
  const IconComponent = ICON_MAP[item.iconKey] ?? SiHtml5;
  const orderNumber = String(index + 1).padStart(2, "0");

  return (
    <Reveal
      className="group relative min-h-30 sm:min-h-35.5 pt-5.5 px-3.5 pb-4 flex flex-col justify-between border-r border-b border-line transition-colors duration-250 hover:text-brand-blue hover:bg-[rgba(37,99,235,0.035)]"
      delay={(index % 7) * 45}
    >
      <div
        role="group"
        aria-label={`${item.name}, item ${orderNumber}`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="flex h-full w-full flex-col justify-between"
      >
        <span
          className="inline-flex items-center justify-start font-display font-semibold text-[1.8rem] leading-none tracking-[-0.08em] origin-bottom-left transition-transform duration-250 group-hover:-translate-y-0.75 group-hover:scale-[1.08]"
          aria-hidden="true"
        >
          <IconComponent
            style={{ color: isHovered ? item.hoverColor : "currentColor" }}
            className="h-8 w-8 transition-colors duration-200"
          />
        </span>

        <span className="text-[0.72rem] font-medium">{item.name}</span>

        <i
          className="not-italic absolute right-2.75 top-2.5 text-[#a5a9b0] text-[0.46rem] leading-none"
          aria-hidden="true"
        >
          {orderNumber}
        </i>
      </div>
    </Reveal>
  );
}
