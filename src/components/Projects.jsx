import { motion } from "framer-motion";
import { FiFolder } from "react-icons/fi";
import { projects } from "../data/content";
import { useTilt } from "../hooks/useTilt";
import "./Projects.css";

function ProjectCard({ project, index }) {
  const tilt = useTilt(8);

  return (
    <motion.div
      className="project-card glass"
      ref={tilt.ref}
      onMouseMove={tilt.onMouseMove}
      onMouseLeave={tilt.onMouseLeave}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, delay: index * 0.12 }}
    >
      <span className="project-card__glow" aria-hidden="true" />
      <motion.span
        className="project-card__icon"
        whileHover={{ rotate: -10, scale: 1.1 }}
        transition={{ type: "spring", stiffness: 300, damping: 10 }}
      >
        <FiFolder />
      </motion.span>
      <h3 className="project-card__title">{project.title}</h3>
      <p className="project-card__desc">{project.description}</p>
      <div className="project-card__tags">
        {project.tech.map((t, ti) => (
          <motion.span
            key={t}
            initial={{ opacity: 0, scale: 0.7 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.8 }}
            transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.3 + ti * 0.08 }}
          >
            {t}
          </motion.span>
        ))}
      </div>
    </motion.div>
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

        <div className="projects__grid">
          {projects.map((project, i) => (
            <ProjectCard project={project} index={i} key={project.title} />
          ))}
        </div>
      </div>
    </section>
  );
}
