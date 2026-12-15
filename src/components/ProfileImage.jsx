import { FaReact, FaJava } from "react-icons/fa";
import { SiAngular, SiMongodb } from "react-icons/si";
import { personal } from "../data/content";
import "./ProfileImage.css";

// one icon per quarter of the circle: top, right, bottom, left
const ORBIT_ICONS = [
  { Icon: FaReact, label: "React", angle: 0 },
  { Icon: SiAngular, label: "Angular", angle: 90 },
  { Icon: FaJava, label: "Java", angle: 180 },
  { Icon: SiMongodb, label: "MongoDB", angle: 270 },
];

export default function ProfileImage() {
  return (
    <div className="profile-photo">
      <div className="profile-photo__ring" aria-hidden="true" />

      <div className="profile-photo__frame">
        <img
          src="/hero.webp"
          alt={`${personal.name} — illustration of a developer working on a laptop`}
          className="profile-photo__img"
          width="800"
          height="800"
        />
      </div>

      {/* the whole track turns; each badge turns back so its icon stays upright */}
      <div className="profile-photo__orbit" aria-hidden="true">
        {ORBIT_ICONS.map(({ Icon, label, angle }) => (
          <span
            key={label}
            className="profile-photo__slot"
            style={{ "--angle": `${angle}deg` }}
          >
            <span className="profile-photo__badge" title={label}>
              <Icon />
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
