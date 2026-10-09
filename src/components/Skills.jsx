import { motion } from "framer-motion";
import {
  FaReact,
  FaJava,
  FaDatabase,
  FaGitAlt,
  FaHtml5,
  FaCss3Alt,
} from "react-icons/fa";
import { SiAngular, SiJavascript, SiMongodb, SiPhp, SiNodedotjs } from "react-icons/si";
import { TbBrandVscode } from "react-icons/tb";
import { skills } from "../data/content";
import "./Skills.css";

const ICONS = {
  React: FaReact,
  Angular: SiAngular,
  JavaScript: SiJavascript,
  HTML5: FaHtml5,
  CSS3: FaCss3Alt,
  Java: FaJava,
  "Node.js / Express": SiNodedotjs,
  PHP: SiPhp,
  "SQL / MySQL": FaDatabase,
  MongoDB: SiMongodb,
  "Git & GitHub": FaGitAlt,
  "VS Code": TbBrandVscode,
};

const CATEGORIES = [
  { key: "frontend", label: "Frontend" },
  { key: "backend", label: "Backend" },
  { key: "database", label: "Database" },
  { key: "tools", label: "Tools" },
];

function SkillChip({ name, index }) {
  const Icon = ICONS[name];
  return (
    <motion.span
      className="skill-chip"
      initial={{ opacity: 0, y: 14, scale: 0.7 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ type: "spring", stiffness: 260, damping: 16, delay: index * 0.1 }}
      whileHover={{ scale: 1.08, y: -4 }}
      whileTap={{ scale: 0.96 }}
    >
      {Icon && (
        <motion.span
          className="skill-chip__icon"
          whileHover={{ rotate: 14, scale: 1.2 }}
          transition={{ type: "spring", stiffness: 300, damping: 10 }}
        >
          <Icon />
        </motion.span>
      )}
      {name}
    </motion.span>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="section skills">
      <div className="container">
        <div className="section-head">
          <span className="section-eyebrow">What I Work With</span>
          <h2 className="section-title">
            My <span>Skills</span>
          </h2>
          <p className="section-subtitle">
            A full-stack toolkit spanning modern frontend frameworks, backend logic and databases.
          </p>
        </div>

        <div className="skills__grid">
          {CATEGORIES.map((cat, i) => (
            <motion.div
              key={cat.key}
              className="skill-category glass"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -6 }}
            >
              <h3 className="skill-category__title">{cat.label}</h3>
              <div className="skill-chip-list">
                {skills[cat.key].map((name, j) => (
                  <SkillChip key={name} name={name} index={j} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="soft-skills glass"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
        >
          <h3 className="skill-category__title">Soft Skills</h3>
          <div className="soft-skills__tags">
            {skills.soft.map((skill, i) => (
              <motion.span
                key={skill}
                className="soft-skills__tag"
                initial={{ opacity: 0, y: 14, scale: 0.7 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ type: "spring", stiffness: 260, damping: 16, delay: i * 0.1 }}
                whileHover={{ scale: 1.08, y: -4 }}
                whileTap={{ scale: 0.96 }}
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
