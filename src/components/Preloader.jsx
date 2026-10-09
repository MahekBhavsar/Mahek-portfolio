import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { personal } from "../data/content";
import "./Preloader.css";

const TOTAL_MS = 2200;
const DOTS = [0, 1, 2, 3, 4];

export default function Preloader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), TOTAL_MS);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        >
          <div className="preloader__dots">
            {DOTS.map((i) => (
              <span key={i} className="preloader__dot" style={{ "--i": i }} />
            ))}
          </div>

          <motion.p
            className="preloader__tagline"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            Loading {personal.name}&rsquo;s Portfolio&hellip;
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
