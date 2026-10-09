import { motion } from "framer-motion";
import { FiBriefcase } from "react-icons/fi";
import { experience } from "../data/content";
import "./Experience.css";

export default function Experience() {
  return (
    <section id="experience" className="section experience">
      <div className="container">
        <div className="section-head">
          <span className="section-eyebrow">My Journey</span>
          <h2 className="section-title">
            Work <span>Experience</span>
          </h2>
        </div>

        <div className="timeline">
          {experience.map((item, i) => (
            <motion.div
              className="timeline__item"
              key={item.company}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
            >
              <span className={`timeline__dot ${item.current ? "timeline__dot--live" : ""}`}>
                <FiBriefcase />
              </span>
              <motion.div className="timeline__card glass" whileHover={{ y: -6 }}>
                <div className="timeline__card-head">
                  <h3>{item.role}</h3>
                  {item.current && (
                    <motion.span
                      className="timeline__badge"
                      animate={{ opacity: [1, 0.6, 1] }}
                      transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                    >
                      Current
                    </motion.span>
                  )}
                </div>
                <p className="timeline__company">{item.company}</p>
                <p className="timeline__period">
                  {item.period} · {item.duration}
                </p>
                <ul className="timeline__points">
                  {item.points.map((point, pi) => (
                    <motion.li
                      key={point}
                      initial={{ opacity: 0, x: -14 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.8 }}
                      transition={{ duration: 0.4, delay: 0.2 + pi * 0.1 }}
                    >
                      {point}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
