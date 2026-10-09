import { motion } from "framer-motion";
import { personal, stats } from "../data/content";
import { useCountUp } from "../hooks/useCountUp";
import "./About.css";

function StatCard({ stat, index }) {
  const [ref, value] = useCountUp(stat.value);
  return (
    <motion.div
      ref={ref}
      className="stat-card glass"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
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
          <span className="section-eyebrow">Get To Know Me</span>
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
