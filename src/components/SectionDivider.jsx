import { motion } from "framer-motion";
import "./SectionDivider.css";

export default function SectionDivider() {
  return (
    <motion.div
      className="section-divider"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.8 }}
      transition={{ duration: 0.6 }}
    >
      <motion.span
        className="section-divider__line"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: 0.9, ease: "easeInOut" }}
      />
      <motion.span
        className="section-divider__ornament"
        initial={{ opacity: 0, rotate: -90, scale: 0.4 }}
        whileInView={{ opacity: 1, rotate: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: 0.6, delay: 0.5 }}
      >
        ❧
      </motion.span>
      <motion.span
        className="section-divider__line"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: 0.9, ease: "easeInOut" }}
      />
    </motion.div>
  );
}
