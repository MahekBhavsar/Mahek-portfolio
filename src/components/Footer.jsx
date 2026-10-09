import { motion } from "framer-motion";
import { FiMail, FiArrowUp } from "react-icons/fi";
import { FaLinkedinIn, FaGithub } from "react-icons/fa";
import { personal } from "../data/content";
import "./Footer.css";

export default function Footer() {
  const year = new Date().getFullYear();
  const links = [
    { href: `mailto:${personal.email}`, Icon: FiMail, label: "Email", external: false },
    { href: personal.linkedin, Icon: FaLinkedinIn, label: "LinkedIn", external: true },
    { href: personal.github, Icon: FaGithub, label: "GitHub", external: true },
  ];

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <motion.span
          className="footer__logo"
          whileHover={{ rotate: -8, scale: 1.08 }}
          transition={{ type: "spring", stiffness: 300, damping: 12 }}
        >
          {personal.initials}
        </motion.span>

        <div className="footer__socials">
          {links.map(({ href, Icon, label, external }, i) => (
            <motion.a
              key={label}
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noreferrer" : undefined}
              aria-label={label}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.8 }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              whileHover={{ y: -4, scale: 1.1 }}
            >
              <Icon />
            </motion.a>
          ))}
        </div>

        <p className="footer__copy">
          © {year} {personal.name}. All rights reserved.
        </p>

        <motion.a
          href="#home"
          className="footer__top"
          aria-label="Back to top"
          whileHover={{ scale: 1.15, y: -3 }}
          whileTap={{ scale: 0.9 }}
          animate={{ y: [0, -5, 0] }}
          transition={{ y: { duration: 2.2, repeat: Infinity, ease: "easeInOut" } }}
        >
          <FiArrowUp />
        </motion.a>
      </div>
    </footer>
  );
}
