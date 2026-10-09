import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiMail, FiDownload, FiCopy, FiCheck } from "react-icons/fi";
import { FaLinkedinIn, FaGithub } from "react-icons/fa";
import { personal } from "../data/content";
import MagneticButton from "./MagneticButton";
import "./Contact.css";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard API unavailable — user can still select the text manually
    }
  };

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <div className="section-head">
          <span className="section-eyebrow">Get In Touch</span>
          <h2 className="section-title">
            Let's <span>Connect</span>
          </h2>
          <p className="section-subtitle">
            Open to new opportunities and collaborations — feel free to reach out.
          </p>
        </div>

        <motion.div
          className="contact__card glass"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <div className="contact__email">
            <span className="contact__email-icon">
              <FiMail />
            </span>
            <span className="contact__email-text">{personal.email}</span>
            <motion.button
              className="contact__copy"
              onClick={handleCopy}
              aria-label="Copy email"
              whileHover={{ scale: 1.12 }}
              whileTap={{ scale: 0.9 }}
            >
              <AnimatePresence mode="wait" initial={false}>
                {copied ? (
                  <motion.span
                    key="check"
                    initial={{ scale: 0.5, opacity: 0, rotate: -90 }}
                    animate={{ scale: 1, opacity: 1, rotate: 0 }}
                    exit={{ scale: 0.5, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <FiCheck />
                  </motion.span>
                ) : (
                  <motion.span
                    key="copy"
                    initial={{ scale: 0.5, opacity: 0, rotate: 90 }}
                    animate={{ scale: 1, opacity: 1, rotate: 0 }}
                    exit={{ scale: 0.5, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <FiCopy />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </div>

          <div className="contact__actions">
            <MagneticButton href={`mailto:${personal.email}`} className="btn btn-primary">
              <FiMail /> Email Me
            </MagneticButton>
            <MagneticButton
              href={personal.linkedin}
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline"
            >
              <FaLinkedinIn /> LinkedIn
            </MagneticButton>
            <MagneticButton
              href={personal.github}
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline"
            >
              <FaGithub /> GitHub
            </MagneticButton>
            <MagneticButton href={personal.resumeUrl} download className="btn btn-outline">
              <FiDownload /> Resume
            </MagneticButton>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
