import { motion } from "framer-motion";
import { FaReact, FaJava } from "react-icons/fa";
import { SiAngular, SiMongodb } from "react-icons/si";
import { personal } from "../data/content";
import "./ProfileImage.css";

const ORBIT_ICONS = [
  { Icon: FaReact, style: { top: "-6%", left: "50%" } },
  { Icon: SiAngular, style: { top: "50%", left: "104%" } },
  { Icon: FaJava, style: { top: "104%", left: "50%" } },
  { Icon: SiMongodb, style: { top: "50%", left: "-6%" } },
];

export default function ProfileImage() {
  return (
    <div className="profile-photo">
      <motion.div
        className="profile-photo__ring"
        animate={{ rotate: 360 }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
      />
      <div className="profile-photo__frame">
        <img
          src="/coder-girl.svg"
          alt={`${personal.name} — illustration of a developer working on a laptop`}
          className="profile-photo__img"
        />
      </div>

      {ORBIT_ICONS.map(({ Icon, style }, i) => (
        <motion.span
          key={i}
          className="profile-photo__badge"
          style={style}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1, y: [0, -8, 0] }}
          transition={{
            opacity: { duration: 0.5, delay: 0.6 + i * 0.12 },
            scale: { duration: 0.5, delay: 0.6 + i * 0.12 },
            y: { duration: 3 + i * 0.4, repeat: Infinity, ease: "easeInOut", delay: i * 0.3 },
          }}
        >
          <Icon />
        </motion.span>
      ))}
    </div>
  );
}
