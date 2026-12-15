import { FaReact, FaJava, FaDatabase, FaGitAlt, FaHtml5, FaCss3Alt } from "react-icons/fa";
import { SiAngular, SiJavascript, SiMongodb, SiPhp, SiNodedotjs } from "react-icons/si";
import { TbBrandVscode } from "react-icons/tb";
import { FiBarChart2 } from "react-icons/fi";

// Icon + brand colour per skill, shared by the Skills and Experience sections.
// The colour only appears on hover; at rest icons stay rose.
export const SKILL_META = {
  React: { Icon: FaReact, color: "#61dafb" },
  Angular: { Icon: SiAngular, color: "#ff5470" },
  JavaScript: { Icon: SiJavascript, color: "#f7df1e" },
  HTML5: { Icon: FaHtml5, color: "#ff7a45" },
  CSS3: { Icon: FaCss3Alt, color: "#4aa8ff" },
  Java: { Icon: FaJava, color: "#ffa24d" },
  "Node.js / Express": { Icon: SiNodedotjs, color: "#6fcf6f" },
  PHP: { Icon: SiPhp, color: "#9ea5ff" },
  "SQL / MySQL": { Icon: FaDatabase, color: "#4cc3de" },
  MongoDB: { Icon: SiMongodb, color: "#5fd068" },
  "Git & GitHub": { Icon: FaGitAlt, color: "#ff7a5c" },
  "VS Code": { Icon: TbBrandVscode, color: "#4aa8ff" },
  // names as written in the projects list
  "Node.js": { Icon: SiNodedotjs, color: "#6fcf6f" },
  MySQL: { Icon: FaDatabase, color: "#4cc3de" },
  SQL: { Icon: FaDatabase, color: "#4cc3de" },
  "Power BI": { Icon: FiBarChart2, color: "#f2c811" },
};
