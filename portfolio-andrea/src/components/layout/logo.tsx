import "./logo.css";

const PETALS = [0, 45, 90, 135];

/** Logotipo «andrea.» con la flor que gira al pasar el ratón. */
export const Logo = ({ label }: { label?: string }) => (
  <a className="logo" href="#home" aria-label={label}>
    <span className="bloom" aria-hidden="true">
      {PETALS.map((deg) => (
        <b key={deg} style={{ transform: `rotate(${deg}deg)` }} />
      ))}
    </span>
    andrea<span>.</span>
  </a>
);
