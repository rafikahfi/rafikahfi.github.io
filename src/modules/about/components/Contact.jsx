import Reveal from "../../../components/Reveal";
import { profileMeta, socialLinks } from "../../../constants/profileData";

function ArrowUpRight({ size = 16, className = "" }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M7 17 17 7M8 7h9v9"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SocialIcon({ name }) {
  if (name === "GitHub") {
    return (
      <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
        <path
          fill="currentColor"
          d="M12 .8a11.4 11.4 0 0 0-3.6 22.2c.6.1.8-.2.8-.5v-2.2c-3.3.7-4-1.4-4-1.4-.6-1.4-1.4-1.8-1.4-1.8-1.1-.8.1-.8.1-.8 1.2.1 1.9 1.3 1.9 1.3 1.1 1.9 2.9 1.3 3.6 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.3 11.3 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.7 1.7.3 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.5A11.4 11.4 0 0 0 12 .8Z"
        />
      </svg>
    );
  }

  if (name === "LinkedIn") {
    return (
      <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
        <path
          fill="currentColor"
          d="M5.3 7.9H1.7V22h3.6V7.9ZM5.6 3.6A2.1 2.1 0 1 0 1.4 3.6a2.1 2.1 0 0 0 4.2 0ZM22.6 13.9c0-4.2-2.2-6.2-5.2-6.2-2.4 0-3.5 1.3-4.1 2.2v-2H9.7V22h3.6v-7c0-1.8.4-3.6 2.7-3.6 2.3 0 2.3 2.1 2.3 3.7V22h3.6l.7-8.1Z"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 shrink-0" aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="12" r="4.25" stroke="currentColor" strokeWidth="2" />
      <circle cx="17.7" cy="6.4" r="1.2" fill="currentColor" />
    </svg>
  );
}

export default function Contact() {
  const emailAddress = profileMeta.email || "rafikahfi01@gmail.com";

  return (
    <Reveal delay={140} className="mt-[75px] md:mt-[100px]" id="contact">
      <div aria-labelledby="contact-heading">
        <p className="text-brand-blue uppercase tracking-[0.12em] text-[0.62rem] font-semibold">
          Let’s make something useful.
        </p>

        <h3
          id="contact-heading"
          className="mt-[16px] font-display font-semibold text-[clamp(2.2rem,4.5vw,4.5rem)] leading-[1.05] tracking-[-0.06em]"
        >
          Have a project in mind?
          <br />
          <a
            href={`mailto:${emailAddress}`}
            aria-label={`Send an email to ${emailAddress}`}
            className="group inline-flex items-center gap-[12px] text-brand-blue"
          >
            <span>Let’s talk.</span>
            <ArrowUpRight
              size={32}
              className="w-7 h-7 sm:w-8 sm:h-8 shrink-0 transition-transform duration-250 group-hover:translate-x-[5px] group-hover:-translate-y-[5px]"
            />
          </a>
        </h3>

        <nav
          className="flex flex-col max-[420px]:flex-col sm:flex-row flex-wrap gap-[8px] mt-[38px]"
          aria-label="Social media links"
        >
          {socialLinks.map(({ id, name, href, ariaLabel }) => (
            <a
              key={id || name}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={ariaLabel || `Visit ${name} profile`}
              className="flex items-center justify-between sm:justify-start gap-[9px] px-[13px] py-[10px] border border-line rounded-full text-[0.72rem] transition-all duration-200 hover:bg-ink hover:text-white hover:-translate-y-[2px]"
            >
              <SocialIcon name={name} />
              <span className="flex-1 sm:flex-initial">{name}</span>
              <ArrowUpRight size={15} className="w-[15px] h-[15px] shrink-0" />
            </a>
          ))}
        </nav>
      </div>
    </Reveal>
  );
}
