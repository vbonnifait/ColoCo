import { U } from "../data/constants.js";

export function Av({ who, size = 30 }) {
  const u = U[who] || { col: "#888", av: "?" };
  return (
    <div
      className="avatar"
      style={{ width: size, height: size, fontSize: size * 0.33, "--user-col": u.col }}
    >
      {u.av}
    </div>
  );
}

export function Chip({ who }) {
  const u = U[who];
  return (
    <span className="chip" style={{ "--user-col": u.col, "--user-bg": u.bg }}>
      {u.name}
    </span>
  );
}

export function Ic({ n, sz = 15, style: sx = {}, className = "" }) {
  return <i className={`ti ti-${n} ic ${className}`} style={{ fontSize: sz, ...sx }} aria-hidden="true" />;
}

export function Pill({ children, onClick, active, col, bg }) {
  return (
    <button
      onClick={onClick}
      className={`pill${active ? " active" : ""}`}
      style={{ "--active-col": col || "#555", "--inactive-bg": bg || "#eee" }}
    >
      {children}
    </button>
  );
}

export function ABt({ children, onClick, col, ghost }) {
  return (
    <button onClick={onClick} className={`action-btn${ghost ? " ghost" : ""}`} style={{ "--btn-col": col }}>
      {children}
    </button>
  );
}
