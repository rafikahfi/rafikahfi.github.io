import { useState } from "react";
import Reveal from "../../../components/Reveal";
import { profileMeta, socialLinks } from "../../../constants/profileData";

const INITIAL_FORM = {
  name: "",
  email: "",
  message: "",
};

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
  const safeSocialLinks = Array.isArray(socialLinks) ? socialLinks : [];
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [status, setStatus] = useState({ type: "", message: "" });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (status.message) {
      setStatus({ type: "", message: "" });
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedMessage = formData.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setStatus({
        type: "error",
        message: "Please fill in your name, email address, and message first.",
      });
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${trimmedName}`);
    const body = encodeURIComponent(`Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\nMessage:\n${trimmedMessage}`);

    window.location.href = `mailto:${emailAddress}?subject=${subject}&body=${body}`;

    setStatus({
      type: "success",
      message: "Your mail app should open with a pre-filled draft. You can also email me directly anytime.",
    });
    setFormData(INITIAL_FORM);
  };

  return (
    <div className="mt-18.75 md:mt-25 scroll-mt-24" id="contact">
      <Reveal delay={140}>
        <div aria-labelledby="contact-heading">
          <p className="text-brand-blue uppercase tracking-[0.12em] text-[0.62rem] font-semibold">
            Let’s make something useful.
          </p>

          <h3
            id="contact-heading"
            className="mt-4 font-display font-semibold text-[clamp(2.2rem,4.5vw,4.5rem)] leading-[1.05] tracking-[-0.06em]"
          >
            Have a project in mind?
            <br />
            <a
              href={`mailto:${emailAddress}`}
              aria-label={`Send an email to ${emailAddress}`}
              className="group inline-flex items-center gap-3 text-brand-blue"
            >
              <span>Let’s talk.</span>
              <ArrowUpRight
                size={32}
                className="w-7 h-7 sm:w-8 sm:h-8 shrink-0 transition-transform duration-250 group-hover:translate-x-1.25 group-hover:-translate-y-1.25"
              />
            </a>
          </h3>

          <form
            onSubmit={handleSubmit}
            noValidate
            aria-label="Contact form"
            className="mt-8.5 p-5.5 sm:p-7 bg-white border border-line rounded-[20px] shadow-[0_18px_50px_rgba(15,23,42,0.05)]"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4.5">
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="contact-name"
                  className="text-[0.68rem] font-semibold uppercase tracking-widest text-muted"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.75 rounded-xl border border-line bg-paper/60 text-[0.88rem] text-ink placeholder:text-muted/70 transition-colors duration-200 focus:bg-white focus:border-brand-blue focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="contact-email"
                  className="text-[0.68rem] font-semibold uppercase tracking-widest text-muted"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.75 rounded-xl border border-line bg-paper/60 text-[0.88rem] text-ink placeholder:text-muted/70 transition-colors duration-200 focus:bg-white focus:border-brand-blue focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-4.5 flex flex-col gap-2">
              <label
                htmlFor="contact-message"
                className="text-[0.68rem] font-semibold uppercase tracking-widest text-muted"
              >
                Messages
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                placeholder="Tell me about your project, timeline, or idea..."
                value={formData.message}
                onChange={handleChange}
                className="w-full px-3.5 py-3 rounded-xl border border-line bg-paper/60 text-[0.88rem] text-ink placeholder:text-muted/70 transition-colors duration-200 resize-y min-h-29 focus:bg-white focus:border-brand-blue focus:outline-none"
              />
            </div>

            {status.message && (
              <p
                role="status"
                aria-live="polite"
                className={`mt-3.5 text-[0.78rem] leading-normal ${
                  status.type === "error" ? "text-[#b91c1c]" : "text-[#14734b]"
                }`}
              >
                {status.message}
              </p>
            )}

            <div className="mt-5.5 flex flex-wrap items-center justify-between gap-3.5">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2.5 min-h-11.5 px-5.5 rounded-full bg-brand-blue text-white text-[0.82rem] font-semibold shadow-[0_8px_24px_rgba(37,99,235,0.22)] transition-all duration-200 hover:bg-brand-blue-dark hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Send Message</span>
                <ArrowUpRight size={16} className="w-4 h-4 shrink-0" />
              </button>

              <span className="text-[0.72rem] text-muted">
                Prefer direct email?{" "}
                <a
                  href={`mailto:${emailAddress}`}
                  className="font-medium text-ink underline underline-offset-4 hover:text-brand-blue"
                >
                  {emailAddress}
                </a>
              </span>
            </div>
          </form>

          <nav
            className="flex flex-col max-[420px]:flex-col sm:flex-row flex-wrap gap-2 mt-7"
            aria-label="Social media links"
          >
            {safeSocialLinks.map(({ id, name, href, ariaLabel }) => (
              <a
                key={id || name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={ariaLabel || `Visit ${name} profile`}
                className="flex items-center justify-between sm:justify-start gap-2.25 px-3.25 py-2.5 border border-line rounded-full text-[0.72rem] transition-all duration-200 hover:bg-ink hover:text-white hover:-translate-y-0.5"
              >
                <SocialIcon name={name} />
                <span className="flex-1 sm:flex-initial">{name}</span>
                <ArrowUpRight size={15} className="w-3.75 h-3.75 shrink-0" />
              </a>
            ))}
          </nav>
        </div>
      </Reveal>
    </div>
  );
}
