import Reveal from "../../../components/Reveal";

export default function AboutContent() {
  return (
    <div className="about-copy" aria-labelledby="about-heading">
      <Reveal>
        <h2 id="about-heading">
          Curious by nature.
          <br />
          Precise by practice.
        </h2>
      </Reveal>

      <Reveal delay={60}>
        <p className="about-intro">
          I’m Rafi Kahfi Yugi, a web developer who enjoys making complex things feel clear and approachable.
        </p>
      </Reveal>

      <Reveal delay={100} className="about-body">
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
