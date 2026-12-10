import { useState } from "react";
import {
  SiBootstrap,
  SiCss,
  SiExpress,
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

const ICON_MAP = {
  html: SiHtml5,
  css: SiCss,
  javascript: SiJavascript,
  bootstrap: SiBootstrap,
  tailwind: SiTailwindcss,
  vite: SiVite,
  react: SiReact,
  typescript: SiTypescript,
  mongodb: SiMongodb,
  express: SiExpress,
  nodejs: SiNodedotjs,
  supabase: SiSupabase,
  vercel: SiVercel,
  netlify: SiNetlify,
};

export default function ToolkitItem({ item }) {
  const [isHovered, setIsHovered] = useState(false);
  const IconComponent = ICON_MAP[item.iconKey] ?? SiHtml5;

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group flex flex-col items-center justify-center text-center transition-transform duration-200 hover:-translate-y-1"
    >
      <IconComponent
        aria-hidden="true"
        style={{ color: isHovered ? item.hoverColor : "#171717" }}
        className="h-11 w-11 transition-colors duration-200 sm:h-12 sm:w-12"
      />
      <span className="mt-2.5 text-sm font-medium text-neutral-900">{item.name}</span>
    </div>
  );
}
