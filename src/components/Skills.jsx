import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiMonitor, FiServer, FiDatabase, FiTool } from "react-icons/fi";
import { skills } from "../data/content";
import { SKILL_META } from "../data/skillMeta";
import "./Skills.css";

// Listed top to bottom, the way a request travels: screen -> logic -> data -> workflow.
const LAYERS = [
  { key: "frontend", label: "Frontend", Icon: FiMonitor, note: "What people see and click. Responsive, accessible interfaces." },
  { key: "backend", label: "Backend", Icon: FiServer, note: "The logic behind the screen: APIs, validation and business rules." },
  { key: "database", label: "Database", Icon: FiDatabase, note: "Where the data lives: schemas, queries and reliable storage." },
  { key: "tools", label: "Tools", Icon: FiTool, note: "How the work ships: version control, editor and reporting." },
];

const PLATE_GAP = 70; // vertical distance between slabs in the 3D stack
const PLATE_OPEN = 60; // extra lift for slabs sitting above the selected one

export default function Skills() {
  const [active, setActive] = useState("frontend");
  const activeIndex = LAYERS.findIndex((l) => l.key === active);

  return (
    <section id="skills" className="section skills">
      <div className="container">
        <div className="section-head">
          <h2 className="section-title">
            My <span>Skills</span>
          </h2>
          <p className="section-subtitle">
            A full-stack toolkit spanning modern frontend frameworks, backend logic and databases.
          </p>
        </div>

        <motion.div
          className="stage"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}
        >
          <div className="stack-scene">
            <div className="stack" aria-hidden="true">
              {LAYERS.map((layer, i) => (
                <div
                  key={layer.key}
                  className={`plate ${active === layer.key ? "is-active" : ""}`}
                  // slabs above the selected one lift away so its face stays visible
                  style={{ "--z": (LAYERS.length - 1 - i) * PLATE_GAP + (i < activeIndex ? PLATE_OPEN : 0) }}
                  onClick={() => setActive(layer.key)}
                >
                  <span className="plate__edge" />
                  <span className="plate__top">
                    <layer.Icon />
                  </span>
                </div>
              ))}
            </div>
          </div>

          <ul className="layers">
            {LAYERS.map((layer) => {
              const open = active === layer.key;
              const items = skills[layer.key];
              return (
                <li key={layer.key} className={`layer ${open ? "is-open" : ""}`}>
                  <button
                    type="button"
                    className="layer__btn"
                    aria-expanded={open}
                    aria-controls={`layer-${layer.key}`}
                    onClick={() => setActive(layer.key)}
                  >
                    <span className="layer__name">{layer.label}</span>
                    <span className="layer__count">{items.length} skills</span>
                  </button>

                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        id={`layer-${layer.key}`}
                        role="region"
                        aria-label={`${layer.label} skills`}
                        className="layer__panel"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.2, 0.7, 0.2, 1] }}
                      >
                        <p className="layer__note">{layer.note}</p>
                        <ul className="layer__skills">
                          {items.map((name) => {
                            const meta = SKILL_META[name];
                            const Icon = meta?.Icon;
                            return (
                              <li
                                key={name}
                                className="sticker"
                                style={meta ? { "--brand": meta.color } : undefined}
                              >
                                {Icon && (
                                  <span className="sticker__icon" aria-hidden="true">
                                    <Icon />
                                  </span>
                                )}
                                {name}
                              </li>
                            );
                          })}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </motion.div>

        <motion.div
          className="soft"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
        >
          <span className="soft__label">Beyond the code</span>
          <p className="soft__list">
            {skills.soft.map((skill, i) => (
              <span key={skill}>
                {skill}
                {i < skills.soft.length - 1 && <i aria-hidden="true"> / </i>}
              </span>
            ))}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
