import Reveal from "../../components/Reveal";
import SectionLabel from "../../components/SectionLabel";
import { TOOLKIT_DATA } from "../../constants/toolkitData";
import ToolkitItem from "./components/ToolkitItem";

export default function Toolkit() {
  return (
    <section className="section toolkit-section" id="toolkit" aria-labelledby="toolkit-heading">
      <Reveal>
        <SectionLabel index="02">Capabilities</SectionLabel>
      </Reveal>

      <Reveal className="toolkit-heading">
        <h2 id="toolkit-heading">My Toolkit</h2>
        <p>A practical stack for turning considered ideas into fast, accessible, and maintainable products.</p>
      </Reveal>

      <div className="tool-grid" role="list" aria-label="Development tools and technologies">
        {TOOLKIT_DATA.map((item, index) => (
          <div role="listitem" key={item.id} className="contents">
            <ToolkitItem item={item} index={index} />
          </div>
        ))}
      </div>
    </section>
  );
}
