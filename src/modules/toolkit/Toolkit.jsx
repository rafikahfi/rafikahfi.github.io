import { TOOLKIT_DATA } from "../../constants/toolkitData";
import ToolkitItem from "./components/ToolkitItem";

export default function Toolkit() {
  return (
    <section
      id="toolkit"
      aria-labelledby="toolkit-heading"
      className="mx-auto min-h-screen w-[90%] max-w-4xl py-16 md:w-4/5"
    >
      <h2 id="toolkit-heading" className="mb-12 text-center text-3xl font-bold text-brand-blue md:text-4xl">
        My Toolkit
      </h2>

      <div className="flex flex-wrap justify-center gap-x-6 gap-y-10 md:gap-x-8 md:gap-y-12">
        {TOOLKIT_DATA.map((item) => (
          <div
            key={item.id}
            className="flex w-[calc(50%-0.75rem)] justify-center sm:w-[calc(33.333%-1rem)] md:w-[calc(20%-1.6rem)]"
          >
            <ToolkitItem item={item} />
          </div>
        ))}
      </div>
    </section>
  );
}
