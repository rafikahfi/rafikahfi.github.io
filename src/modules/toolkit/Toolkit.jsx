import Reveal from "../../components/Reveal";
import SectionLabel from "../../components/SectionLabel";
import { TOOLKIT_DATA } from "../../constants/toolkitData";
import ToolkitItem from "./components/ToolkitItem";

export default function Toolkit() {
  return (
    <section
      className="max-w-container mx-auto pt-[45px] md:pt-[85px] pb-[92px] md:pb-[130px] px-[22px] md:px-[30px]"
      id="toolkit"
      aria-labelledby="toolkit-heading"
    >
      <Reveal>
        <SectionLabel index="02">Capabilities</SectionLabel>
      </Reveal>

      <Reveal className="grid grid-cols-1 md:grid-cols-[1fr_0.55fr] gap-[25px] md:gap-[100px] items-end my-[48px] md:mt-[65px] md:mb-[55px]">
        <h2
          id="toolkit-heading"
          className="font-display font-semibold text-[clamp(2.8rem,5.2vw,5.2rem)] leading-[1.02] tracking-[-0.065em]"
        >
          My Toolkit
        </h2>
        <p className="text-muted text-[0.95rem] leading-[1.7]">
          A practical stack for turning considered ideas into fast, accessible, and maintainable products.
        </p>
      </Reveal>

      <div
        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-7 border-t border-l border-line"
        role="list"
        aria-label="Development tools and technologies"
      >
        {TOOLKIT_DATA.map((item, index) => (
          <div role="listitem" key={item.id} className="contents">
            <ToolkitItem item={item} index={index} />
          </div>
        ))}
      </div>
    </section>
  );
}
