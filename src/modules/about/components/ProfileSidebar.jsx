import Reveal from "../../../components/Reveal";
import { generalInfo, profileMeta } from "../../../constants/profileData";

export default function ProfileSidebar() {
  return (
    <aside aria-label="Personal Profile">
      <Reveal className="profile-card" delay={120}>
        <div className="profile-top">
          <div className="profile-photo">
            <img
              src={profileMeta.portraitImage || "/assets/profile.png"}
              alt={profileMeta.portraitAlt || "Rafi Kahfi Yugi"}
            />
          </div>
          <span>{profileMeta.badgeLabel || "Profile / 2026"}</span>
        </div>

        <h3>{profileMeta.fullName || "Rafi Kahfi Yugi"}</h3>
        <p className="profile-role">{profileMeta.role || "Web Developer"}</p>

        <dl>
          {generalInfo.map((item) => (
            <div key={item.id}>
              <dt>{item.term}</dt>
              <dd>{item.description}</dd>
            </div>
          ))}
        </dl>

        <div className="availability" role="status" aria-live="polite">
          <span className="status-dot" aria-hidden="true" />
          <span>{profileMeta.availabilityText || "Available for select opportunities"}</span>
        </div>
      </Reveal>
    </aside>
  );
}
