import Reveal from "../../../components/Reveal";
import { generalInfo, profileMeta } from "../../../constants/profileData";

export default function ProfileSidebar() {
  const fallbackPortrait = `${import.meta.env.BASE_URL || "/"}assets/profile.png`;

  return (
    <aside aria-label="Personal Profile" className="lg:sticky lg:top-[100px] lg:self-start">
      <Reveal
        className="p-[18px] bg-white border border-line rounded-[20px] shadow-[0_18px_50px_rgba(15,23,42,0.07)]"
        delay={120}
      >
        <div className="flex items-start justify-between">
          <div className="w-[96px] h-[96px] p-[4px] border border-[rgba(37,99,235,0.28)] rounded-full">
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

        <h3 className="mt-[30px] font-display text-[1.55rem] tracking-[-0.04em]">
          {profileMeta.fullName || "Rafi Kahfi Yugi"}
        </h3>
        <p className="mt-[4px] text-muted text-[0.77rem]">{profileMeta.role || "Web Developer"}</p>

        <dl className="mt-[34px] border-t border-line">
          {generalInfo.map((item) => (
            <div
              key={item.id}
              className="grid grid-cols-[39%_61%] py-[14px] border-b border-line text-[0.7rem] leading-[1.45]"
            >
              <dt className="text-muted">{item.term}</dt>
              <dd className="font-medium">{item.description}</dd>
            </div>
          ))}
        </dl>

        <div
          className="flex items-center gap-[10px] mt-[18px] px-[11px] py-[10px] rounded-[9px] bg-[#f2faf6] text-[#14734b] text-[0.62rem] font-medium"
          role="status"
          aria-live="polite"
        >
          <span
            className="w-[6px] h-[6px] rounded-full bg-[#16a36a] shadow-[0_0_0_5px_rgba(22,163,106,0.1)]"
            aria-hidden="true"
          />
          <span>{profileMeta.availabilityText || "Available for select opportunities"}</span>
        </div>
      </Reveal>
    </aside>
  );
}
