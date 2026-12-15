import Reveal from "../../../components/Reveal";

export default function AboutContent() {
  return (
    <div aria-labelledby="about-heading">
      <Reveal>
        <h2
          id="about-heading"
          className="mb-[42px] font-display font-semibold text-[clamp(2.8rem,5.2vw,5.2rem)] leading-[1.02] tracking-[-0.065em]"
        >
          Curious by nature.
          <br className="max-[420px]:hidden" />
          Precise by practice.
        </h2>
      </Reveal>

      <Reveal delay={60}>
        <p className="max-w-[700px] text-[clamp(1.35rem,2.2vw,2rem)] leading-[1.45] tracking-[-0.035em]">
          I’m Rafi Kahfi Yugi, a web developer who enjoys making complex things feel clear and approachable.
        </p>
      </Reveal>

      <Reveal
        delay={100}
        className="max-w-[690px] grid grid-cols-1 md:grid-cols-2 gap-[28px] mt-[42px] text-muted text-[0.9rem] leading-[1.75]"
      >
        <p>
          I hold a Bachelor’s degree in Computer Science with a focus on Web Development. I continue to sharpen my craft
          through self-paced learning on freeCodeCamp, exploring JavaScript, React.js, and modern web standards.
        </p>
        <p>
          When I’m away from the screen, you’ll usually find me running toward a new personal best or getting lost in
          music.
        </p>
      </Reveal>
    </div>
  );
}
