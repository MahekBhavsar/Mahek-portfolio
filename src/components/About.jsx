import { motion } from "framer-motion";
import { FiBriefcase, FiAward, FiCode, FiUsers } from "react-icons/fi";
import { personal, stats } from "../data/content";
import { useCountUp } from "../hooks/useCountUp";
import "./About.css";

// One icon per stat, in the same order as `stats` in content.js
const STAT_ICONS = [FiBriefcase, FiAward, FiCode, FiUsers];

function StatCard({ stat, index }) {
  const [ref, value] = useCountUp(stat.value);
  const Icon = STAT_ICONS[index % STAT_ICONS.length];
  return (
    <motion.div
      ref={ref}
      className="stat-card"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <span className="stat-card__icon" aria-hidden="true">
        <Icon />
      </span>
      <span className="stat-card__value">
        {value}
        {stat.suffix}
      </span>
      <span className="stat-card__label">{stat.label}</span>
    </motion.div>
  );
}

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="container">
        <div className="section-head">
          <h2 className="section-title">
            About <span>Me</span>
          </h2>
        </div>

        <motion.div
          className="about__text"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <p className="accent-text about__quote">"Code thoughtfully, ship reliably."</p>
          {personal.bioParagraphs.map((para) => (
            <p key={para}>{para}</p>
          ))}
        </motion.div>

        <div className="about__stats">
          {stats.map((stat, i) => (
            <StatCard stat={stat} index={i} key={stat.label} />
          ))}
        </div>
      </div>
    </section>
  );
}
