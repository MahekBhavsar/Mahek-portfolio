import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiArrowUpRight, FiCheck, FiCopy, FiDownload } from "react-icons/fi";
import { FaLinkedinIn, FaGithub } from "react-icons/fa";
import { personal } from "../data/content";
import "./Contact.css";

// "https://linkedin.com/in/x" -> "linkedin.com/in/x"
const display = (url) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

const LINKS = [
  { label: "LinkedIn", href: personal.linkedin, Icon: FaLinkedinIn, handle: display(personal.linkedin), external: true },
  { label: "GitHub", href: personal.github, Icon: FaGithub, handle: display(personal.github), external: true },
  { label: "Resume", href: personal.resumeUrl, Icon: FiDownload, handle: "Download PDF", download: true },
];

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard API unavailable — the address is still a visible, selectable mailto link
    }
  };

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <motion.div
          className="cta"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
        >
          <div className="cta__main">
            <span className="cta__label">
              <i aria-hidden="true" /> Get in touch
            </span>
            <h2 className="cta__title">
              Let's <span>Connect</span>
            </h2>
            <p className="cta__sub">
              Open to new opportunities and collaborations — feel free to reach out.
            </p>

            <div className="cta__mail">
              <a className="cta__email" href={`mailto:${personal.email}`}>
                <span className="cta__email-text">{personal.email}</span>
                <FiArrowUpRight aria-hidden="true" />
              </a>
              <button type="button" className="cta__copy" onClick={handleCopy} aria-live="polite">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={copied ? "done" : "copy"}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                  >
                    {copied ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}
                    {copied ? "Copied" : "Copy email"}
                  </motion.span>
                </AnimatePresence>
              </button>
            </div>
          </div>

          {/* the logo's four-point star, drawn large and slowly turning */}
          <div className="cta__art" aria-hidden="true">
            <svg viewBox="0 0 200 200">
              <circle cx="100" cy="100" r="96" />
              <circle cx="100" cy="100" r="66" />
              <path
                className="cta__star"
                d="M100 20C106 70 130 94 180 100 130 106 106 130 100 180 94 130 70 106 20 100 70 94 94 70 100 20Z"
              />
            </svg>
          </div>

          <ul className="cta__links">
            {LINKS.map(({ label, href, Icon, handle, external, download }) => (
              <li key={label}>
                <a
                  href={href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noreferrer" : undefined}
                  download={download ? "" : undefined}
                >
                  <span className="cta__icon" aria-hidden="true">
                    <Icon />
                  </span>
                  <span className="cta__link-text">
                    <strong>{label}</strong>
                    <small>{handle}</small>
                  </span>
                  <FiArrowUpRight className="cta__go" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
