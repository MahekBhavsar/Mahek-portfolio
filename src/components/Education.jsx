import { motion } from "framer-motion";
import { FiAward, FiStar } from "react-icons/fi";
import { education, achievements } from "../data/content";
import "./Education.css";

export default function Education() {
  return (
    <section id="education" className="section education">
      <div className="container">
        <div className="section-head">
          <span className="section-eyebrow">Academic Background</span>
          <h2 className="section-title">
            My <span>Education</span>
          </h2>
        </div>

        <div className="education__grid">
          <motion.div
            className="education__card glass"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            whileHover={{ y: -6 }}
          >
            <motion.span
              className="education__icon"
              animate={{ scale: [1, 1.08, 1] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            >
              <FiAward />
            </motion.span>
            <h3>{education.degree}</h3>
            <p className="education__institute">{education.institute}</p>
            <p className="education__university">{education.university}</p>

            <div className="education__stats">
              <div>
                <span className="education__stat-value">{education.cgpa}/10</span>
                <span className="education__stat-label">CGPA</span>
              </div>
              <div>
                <span className="education__stat-value">{education.percentage}%</span>
                <span className="education__stat-label">Percentage</span>
              </div>
              <div>
                <span className="education__stat-value">{education.classObtained}</span>
                <span className="education__stat-label">Class</span>
              </div>
            </div>

            <p className="education__highlight">🏆 {education.highlight}</p>
          </motion.div>

          <motion.div
            className="education__chart glass"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            whileHover={{ y: -6 }}
          >
            <h3 className="education__chart-title">Semester-wise SGPA</h3>
            <div className="sgpa-chart">
              {education.semesters.map((s, i) => (
                <motion.div
                  className="sgpa-chart__col"
                  key={s.sem}
                  whileHover={{ scale: 1.08 }}
                >
                  <span className="sgpa-chart__value">{s.sgpa}</span>
                  <div className="sgpa-chart__track">
                    <motion.div
                      className="sgpa-chart__bar"
                      initial={{ height: 0 }}
                      whileInView={{ height: `${(s.sgpa / 10) * 100}%` }}
                      viewport={{ once: true, amount: 0.6 }}
                      transition={{ duration: 0.8, delay: i * 0.08, ease: "easeOut" }}
                    />
                  </div>
                  <span className="sgpa-chart__label">{s.sem}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          className="achievements glass"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="achievements__title">Achievements & Certifications</h3>
          <ul className="achievements__list">
            {achievements.map((a, i) => (
              <motion.li
                key={a.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.45, delay: i * 0.12 }}
                whileHover={{ x: 6 }}
              >
                <motion.span
                  className="achievements__icon"
                  whileHover={{ rotate: 18, scale: 1.15 }}
                  transition={{ type: "spring", stiffness: 300, damping: 10 }}
                >
                  <FiStar />
                </motion.span>
                <div>
                  <p className="achievements__item-title">{a.title}</p>
                  <p className="achievements__item-meta">{a.meta}</p>
                </div>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
