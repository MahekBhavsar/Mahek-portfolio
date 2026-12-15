import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { experience } from "../data/content";
import { SKILL_META } from "../data/skillMeta";
import "./Experience.css";

export default function Experience() {
  const trackRef = useRef(null);
  const reduceMotion = useReducedMotion();

  // The rail fills as the timeline scrolls through the viewport.
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start 70%", "end 55%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  return (
    <section id="experience" className="section experience">
      <div className="container">
        <div className="section-head">
          <span className="section-eyebrow">My Journey</span>
          <h2 className="section-title">
            Work <span>Experience</span>
          </h2>
        </div>

        <div className="timeline" ref={trackRef}>
          <span className="timeline__rail" aria-hidden="true">
            <motion.span className="timeline__fill" style={{ scaleY: reduceMotion ? 1 : fill }} />
          </span>

          {experience.map((item) => (
            <motion.article
              className={`xp ${item.current ? "xp--now" : ""}`}
              key={item.company}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}
            >
              <span className="xp__mark" aria-hidden="true">
                {/* four-point sparkle, the same star as in the logo */}
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 1.5C12.9 8 16 11.1 22.5 12 16 12.9 12.9 16 12 22.5 11.1 16 8 12.9 1.5 12 8 11.1 11.1 8 12 1.5Z" />
                </svg>
              </span>

              <div className="xp__card">
                <header className="xp__head">
                  <div className="xp__id">
                    <span className="xp__period">{item.period}</span>
                    <h3 className="xp__role">{item.role}</h3>
                    <p className="xp__company">
                      {item.company}
                      {item.current && (
                        <span className="xp__now">
                          <i aria-hidden="true" /> Current
                        </span>
                      )}
                    </p>
                  </div>
                  <div className="xp__duration">
                    <span className="xp__duration-label">Duration</span>
                    <strong>{item.duration}</strong>
                  </div>
                </header>

                <ul className="xp__points">
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>

                {item.tech && (
                  <ul className="xp__tech" aria-label="Technologies used">
                    {item.tech.map((name) => {
                      const meta = SKILL_META[name];
                      const Icon = meta?.Icon;
                      return (
                        <li key={name} style={meta ? { "--brand": meta.color } : undefined}>
                          {Icon && <Icon aria-hidden="true" />}
                          {name}
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
