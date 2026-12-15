import Reveal from "../../../components/Reveal";
import { generalInfo, profileMeta } from "../../../constants/profileData";

export default function ProfileSidebar() {
  const fallbackPortrait = `${import.meta.env.BASE_URL || "/"}assets/profile.png`;

  return (
    <aside aria-label="Personal Profile" className="lg:sticky lg:top-25 lg:self-start">
      <Reveal
        className="p-4.5 bg-white border border-line rounded-[20px] shadow-[0_18px_50px_rgba(15,23,42,0.07)]"
        delay={120}
      >
        <div className="flex items-start justify-between">
          <div className="w-24 h-24 p-1 border border-[rgba(37,99,235,0.28)] rounded-full">
            <img
              src={profileMeta.portraitImage || fallbackPortrait}
              alt={profileMeta.portraitAlt || "Rafi Kahfi Yugi"}
              className="w-full h-full object-cover object-[center_22%] rounded-full"
            />
          </div>
          <span className="text-muted uppercase tracking-[0.09em] text-[0.5rem]">
            {profileMeta.badgeLabel || "Profile / 2026"}
          </span>
        </div>

        <h3 className="mt-7.5 font-display text-[1.55rem] tracking-[-0.04em]">
          {profileMeta.fullName || "Rafi Kahfi Yugi"}
        </h3>
        <p className="mt-1 text-muted text-[0.77rem]">{profileMeta.role || "Web Developer"}</p>

        <dl className="mt-8.5 border-t border-line">
          {generalInfo.map((item) => (
            <div
              key={item.id}
              className="grid grid-cols-[39%_61%] py-3.5 border-b border-line text-[0.7rem] leading-[1.45]"
            >
              <dt className="text-muted">{item.term}</dt>
              <dd className="font-medium">{item.description}</dd>
            </div>
          ))}
        </dl>

        <div
          className="flex items-center gap-2.5 mt-4.5 px-2.75 py-2.5 rounded-[9px] bg-[#f2faf6] text-[#14734b] text-[0.62rem] font-medium"
          role="status"
          aria-live="polite"
        >
          <span
            className="w-1.5 h-1.5 rounded-full bg-[#16a36a] shadow-[0_0_0_5px_rgba(22,163,106,0.1)]"
            aria-hidden="true"
          />
          <span>{profileMeta.availabilityText || "Available for select opportunities"}</span>
        </div>
      </Reveal>
    </aside>
  );
}
