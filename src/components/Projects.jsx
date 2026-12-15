import { useRef } from "react";
import { motion } from "framer-motion";
import { projects } from "../data/content";
import { SKILL_META } from "../data/skillMeta";
import "./Projects.css";

/* ---------- illustrated app windows (stylised UI sketches, not screenshots) ---------- */

function WindowFrame({ label, children }) {
  return (
    <div className="win">
      <div className="win__bar">
        <i />
        <i />
        <i />
        <span className="win__url">{label}</span>
      </div>
      <div className="win__body">{children}</div>
    </div>
  );
}

function TaxMock() {
  const rows = ["paid", "due", "paid", "paid"];
  return (
    <WindowFrame label="property-tax">
      <div className="tax__stats">
        {[0, 1, 2].map((i) => (
          <div className="tax__stat" key={i}>
            <span className="sk sk--sm" />
            <span className="sk sk--lg" />
          </div>
        ))}
      </div>
      <div className="tax__table">
        {rows.map((status, i) => (
          <div className="tax__row" key={i}>
            <span className="sk" />
            <span className="sk" />
            <em className={`pill pill--${status}`}>{status === "paid" ? "Paid" : "Due"}</em>
          </div>
        ))}
      </div>
      <span className="win__btn">Generate bill</span>
    </WindowFrame>
  );
}

function LeaveMock() {
  // 5 weeks x 7 days; a few approved and pending days
  const approved = [9, 10, 11, 22];
  const pending = [16, 17];
  return (
    <WindowFrame label="leave-requests">
      <div className="leave__cal">
        {Array.from({ length: 28 }, (_, i) => (
          <span
            key={i}
            className={approved.includes(i) ? "is-ok" : pending.includes(i) ? "is-wait" : ""}
          />
        ))}
      </div>
      {[0, 1].map((i) => (
        <div className="leave__req" key={i}>
          <span className="leave__avatar" />
          <div className="leave__lines">
            <span className="sk" />
            <span className="sk sk--sm" />
          </div>
          <span className="win__btn win__btn--sm">Approve</span>
          <span className="win__btn win__btn--sm win__btn--ghost">Reject</span>
        </div>
      ))}
    </WindowFrame>
  );
}

function TimetableMock() {
  // one letter per cell: a-d are subject tints, "." is a free period
  const grid = ["abc.d", "b.acd", "cdab.", ".bdac"];
  return (
    <WindowFrame label="timetable">
      <div className="tt__days">
        {[0, 1, 2, 3, 4].map((i) => (
          <span className="sk" key={i} />
        ))}
      </div>
      <div className="tt__grid">
        {grid.map((row, r) =>
          row.split("").map((c, i) => <span key={`${r}-${i}`} className={`tt__cell tt__cell--${c === "." ? "free" : c}`} />)
        )}
      </div>
    </WindowFrame>
  );
}

const MOCKS = [TaxMock, LeaveMock, TimetableMock];

/* ---------- 3D tilt that follows the pointer ---------- */
function Tilt({ children }) {
  const ref = useRef(null);

  const onMove = (e) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    ref.current.style.setProperty("--ry", `${x * 16}deg`);
    ref.current.style.setProperty("--rx", `${-y * 12}deg`);
  };

  const onLeave = () => {
    ref.current.style.removeProperty("--ry");
    ref.current.style.removeProperty("--rx");
  };

  return (
    <div className="tilt" ref={ref} onPointerMove={onMove} onPointerLeave={onLeave} aria-hidden="true">
      <div className="tilt__inner">{children}</div>
    </div>
  );
}

/* ---------- one project ---------- */
function Case({ project, index }) {
  const Mock = MOCKS[index % MOCKS.length];
  const flip = index % 2 === 1;

  return (
    <motion.article
      className={`case ${flip ? "case--flip" : ""}`}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}
    >
      <div className="case__text">
        <span className="case__kind">{project.kind}</span>
        <h3 className="case__title">{project.title}</h3>
        <p className="case__desc">{project.description}</p>
        <ul className="case__tech" aria-label="Technologies used">
          {project.tech.map((name) => {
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
      </div>

      <div className="case__stage">
        <Tilt>
          <Mock />
        </Tilt>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section projects">
      <div className="container">
        <div className="section-head">
          <span className="section-eyebrow">My Work</span>
          <h2 className="section-title">
            Featured <span>Projects</span>
          </h2>
          <p className="section-subtitle">
            A selection of full-stack systems built to solve real administrative problems.
          </p>
        </div>

        <div className="cases">
          {projects.map((project, i) => (
            <Case project={project} index={i} key={project.title} />
          ))}
        </div>
      </div>
    </section>
  );
}
