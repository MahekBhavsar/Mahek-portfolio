import { FiMail, FiArrowUp } from "react-icons/fi";
import { FaLinkedinIn, FaGithub } from "react-icons/fa";
import { personal } from "../data/content";
import "./Footer.css";

const NAV = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#education", label: "Education" },
  { href: "#projects", label: "Projects" },
];

const SOCIALS = [
  { href: `mailto:${personal.email}`, Icon: FiMail, label: "Email", external: false },
  { href: personal.linkedin, Icon: FaLinkedinIn, label: "LinkedIn", external: true },
  { href: personal.github, Icon: FaGithub, label: "GitHub", external: true },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <a href="#home" className="footer__logo" aria-label={`${personal.name} — back to top`}>
          <img src="/logo.webp" alt="" />
        </a>

        <nav className="footer__nav" aria-label="Footer">
          {NAV.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="footer__actions">
          {SOCIALS.map(({ href, Icon, label, external }) => (
            <a
              key={label}
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noreferrer" : undefined}
              aria-label={label}
              className="footer__social"
            >
              <Icon />
            </a>
          ))}
          <a href="#home" className="footer__top" aria-label="Back to top">
            <FiArrowUp />
          </a>
        </div>
      </div>

      <p className="container footer__copy">
        © {year} {personal.name}. All rights reserved.
      </p>
    </footer>
  );
}
