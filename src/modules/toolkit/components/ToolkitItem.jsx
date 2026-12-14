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
import Reveal from "../../../components/Reveal";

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

export default function ToolkitItem({ item, index }) {
  const [isHovered, setIsHovered] = useState(false);
  const IconComponent = ICON_MAP[item.iconKey] ?? SiHtml5;
  const orderNumber = String(index + 1).padStart(2, "0");

  return (
    <Reveal className="tool-item" delay={(index % 7) * 45}>
      <div
        role="group"
        aria-label={`${item.name}, item ${orderNumber}`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="flex h-full w-full flex-col justify-between"
      >
        <span className="tool-mark" aria-hidden="true">
          <IconComponent
            style={{ color: isHovered ? item.hoverColor : "currentColor" }}
            className="h-8 w-8 transition-colors duration-200"
          />
        </span>
        <span>{item.name}</span>
        <i aria-hidden="true">{orderNumber}</i>
      </div>
    </Reveal>
  );
}
