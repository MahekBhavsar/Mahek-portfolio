import ParticleField from "./ParticleField";
import "./GlobalBackground.css";

export default function GlobalBackground() {
  return (
    <div className="global-bg" aria-hidden="true">
      <span className="global-bg__blob global-bg__blob--1" />
      <span className="global-bg__blob global-bg__blob--2" />
      <span className="global-bg__blob global-bg__blob--3" />
      <span className="global-bg__blob global-bg__blob--4" />
      <span className="global-bg__grid" />
      <ParticleField count={90} />
    </div>
  );
}
