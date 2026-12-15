import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiAward, FiBookOpen, FiFileText } from "react-icons/fi";
import { education, achievements } from "../data/content";
import "./Education.css";

/* ---------- SGPA line chart geometry ---------- */
const W = 600;
const H = 270;
const PAD = { l: 46, r: 26, t: 26, b: 18 };
const Y_MIN = 8.5; // axis starts at 8.5 so the semester-to-semester movement is readable
const Y_MAX = 10;
const TICKS = [9, 9.5, 10];

const sems = education.semesters;
const STEP = (W - PAD.l - PAD.r) / (sems.length - 1);
const px = (i) => PAD.l + i * STEP;
const py = (v) => PAD.t + (1 - (v - Y_MIN) / (Y_MAX - Y_MIN)) * (H - PAD.t - PAD.b);

// smooth curve through the points without overshooting between them
const LINE = sems.reduce((d, s, i) => {
  if (i === 0) return `M ${px(0)} ${py(s.sgpa)}`;
  const mx = (px(i - 1) + px(i)) / 2;
  return `${d} C ${mx} ${py(sems[i - 1].sgpa)} ${mx} ${py(s.sgpa)} ${px(i)} ${py(s.sgpa)}`;
}, "");
const AREA = `${LINE} L ${px(sems.length - 1)} ${H - PAD.b} L ${px(0)} ${H - PAD.b} Z`;

/* ---------- CGPA dial ---------- */
const R = 52;
const CIRC = 2 * Math.PI * R;

function CgpaDial() {
  return (
    <div className="dial">
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <defs>
          <linearGradient id="dialGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#e8b4b8" />
            <stop offset="100%" stopColor="#9c5560" />
          </linearGradient>
        </defs>
        <circle className="dial__track" cx="60" cy="60" r={R} />
        <motion.circle
          className="dial__arc"
          cx="60"
          cy="60"
          r={R}
          strokeDasharray={CIRC}
          initial={{ strokeDashoffset: CIRC }}
          whileInView={{ strokeDashoffset: CIRC * (1 - education.cgpa / 10) }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1.4, ease: [0.2, 0.7, 0.2, 1] }}
        />
      </svg>
      <div className="dial__label">
        <strong>{education.cgpa}</strong>
        <span>CGPA / 10</span>
      </div>
    </div>
  );
}

/* ---------- interactive SGPA chart ---------- */
function SgpaChart() {
  const [sel, setSel] = useState(sems.length - 1);
  const svgRef = useRef(null);

  const cur = sems[sel];

  const pickFromPointer = (e) => {
    const rect = svgRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * W;
    const i = Math.round((x - PAD.l) / STEP);
    setSel(Math.min(sems.length - 1, Math.max(0, i)));
  };

  return (
    <div className="sg">
      <div className="sg__top">
        <div>
          <span className="sg__eyebrow">Semester-wise SGPA</span>
          <div className="sg__readout">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.strong
                key={sel}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                {cur.sgpa.toFixed(2)}
              </motion.strong>
            </AnimatePresence>
            <span>{cur.sem}</span>
          </div>
        </div>
      </div>

      <div className="sg__plot">
        <svg
          ref={svgRef}
          viewBox={`0 0 ${W} ${H}`}
          role="img"
          aria-label={`SGPA by semester, rising from ${sems[0].sgpa} to ${sems[sems.length - 1].sgpa}`}
          onPointerMove={pickFromPointer}
          onPointerDown={pickFromPointer}
        >
          <defs>
            <linearGradient id="sgLine" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#e8b4b8" />
              <stop offset="100%" stopColor="#9c5560" />
            </linearGradient>
            <linearGradient id="sgArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#b76e79" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#b76e79" stopOpacity="0" />
            </linearGradient>
          </defs>

          {TICKS.map((t) => (
            <g key={t}>
              <line className="sg__grid" x1={PAD.l} x2={W - PAD.r} y1={py(t)} y2={py(t)} />
              <text className="sg__tick" x={PAD.l - 12} y={py(t) + 4} textAnchor="end">
                {t.toFixed(1)}
              </text>
            </g>
          ))}

          <motion.path
            d={AREA}
            fill="url(#sgArea)"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 1, delay: 0.5 }}
          />
          <motion.path
            d={LINE}
            className="sg__line"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 1.4, ease: [0.2, 0.7, 0.2, 1] }}
          />

          {sems.map((s, i) => (
            <circle key={s.sem} className="sg__dot" cx={px(i)} cy={py(s.sgpa)} r="4" />
          ))}

          {/* moving cursor: guide line + highlighted point */}
          <g className="sg__cursor" style={{ transform: `translateX(${px(sel)}px)` }}>
            <line x1="0" x2="0" y1={PAD.t - 6} y2={H - PAD.b} />
          </g>
          <g className="sg__pin" style={{ transform: `translate(${px(sel)}px, ${py(cur.sgpa)}px)` }}>
            <circle className="sg__pin-halo" r="14" />
            <circle className="sg__pin-dot" r="7" />
          </g>
        </svg>

        {/* semester buttons double as the x axis and make the chart keyboard accessible */}
        <div className="sg__axis">
          {sems.map((s, i) => (
            <button
              key={s.sem}
              type="button"
              className={i === sel ? "is-active" : ""}
              style={{ left: `${(px(i) / W) * 100}%` }}
              aria-pressed={i === sel}
              onClick={() => setSel(i)}
              onFocus={() => setSel(i)}
            >
              {s.sem.replace("Sem ", "S")}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------- achievements with filters ---------- */
const TYPE_ICON = { Research: FiFileText, Certification: FiAward, School: FiBookOpen };
const FILTERS = ["All", ...Array.from(new Set(achievements.map((a) => a.type)))];

function Achievements() {
  const [filter, setFilter] = useState("All");
  const shown = achievements.filter((a) => filter === "All" || a.type === filter);

  return (
    <div className="ach">
      <div className="ach__head">
        <h3 className="ach__title">Achievements &amp; Certifications</h3>
        <div className="ach__filters" role="group" aria-label="Filter achievements">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              className={f === filter ? "is-active" : ""}
              aria-pressed={f === filter}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <ul className="ach__grid">
        <AnimatePresence mode="popLayout">
          {shown.map((a) => {
            const Icon = TYPE_ICON[a.type] || FiAward;
            return (
              <motion.li
                key={a.title}
                layout
                className={`ach__card ${a.type === "Research" ? "ach__card--feature" : ""}`}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.35, ease: [0.2, 0.7, 0.2, 1] }}
              >
                <span className="ach__icon" aria-hidden="true">
                  <Icon />
                </span>
                <div>
                  <span className="ach__type">{a.type}</span>
                  <p className="ach__name">{a.title}</p>
                  <p className="ach__meta">{a.meta}</p>
                </div>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </ul>
    </div>
  );
}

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

        <div className="edu__top">
          <motion.article
            className="edu__card edu__degree"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}
          >
            <h3 className="edu__name">{education.degree}</h3>
            <p className="edu__institute">{education.institute}</p>
            <p className="edu__university">{education.university}</p>

            <div className="edu__facts">
              <CgpaDial />
              <dl>
                <div>
                  <dt>Percentage</dt>
                  <dd>{education.percentage}%</dd>
                </div>
                <div>
                  <dt>Class</dt>
                  <dd>{education.classObtained}</dd>
                </div>
              </dl>
            </div>

            <p className="edu__topper">
              <FiAward aria-hidden="true" />
              {education.highlight}
            </p>
          </motion.article>

          <motion.article
            className="edu__card"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.12, ease: [0.2, 0.7, 0.2, 1] }}
          >
            <SgpaChart />
          </motion.article>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}
        >
          <Achievements />
        </motion.div>
      </div>
    </section>
  );
}
