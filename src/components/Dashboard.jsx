import { U, CATS } from "../data/constants.js";
import { fmt, fdt, mkey, mfmt, tod } from "../utils/format.js";
import { Av, Ic } from "./Common.jsx";

export default function Dashboard({ exp, msgs, tasks, bal, user, u }) {
  const months = [...new Set(exp.map((e) => mkey(e.date)))].sort().reverse();
  const latest = months[0] || tod().slice(0, 7);
  const mExp = exp.filter((e) => mkey(e.date) === latest);
  const vP = mExp.filter((e) => e.paidBy === "valentin").reduce((s, e) => s + e.amount, 0);
  const mP = mExp.filter((e) => e.paidBy === "manon").reduce((s, e) => s + e.amount, 0);

  const catT = {};
  exp.forEach((e) => {
    const sh = user === "valentin" ? e.split?.v || 0 : e.split?.m || 0;
    if (sh > 0) catT[e.cat] = (catT[e.cat] || 0) + sh;
  });
  const catS = Object.entries(catT).sort((a, b) => b[1] - a[1]);
  const maxC = catS[0]?.[1] || 1;

  const recent = [...exp].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5);
  const myT = tasks.filter((t) => !t.done && t.who === user).slice(0, 3);
  const lastM = [...msgs].reverse()[0];

  return (
    <div className="tab-panel">
      <div className="balance-card" style={{ "--user-col": u.col }}>
        <p className="eyebrow">Solde entre colocataires</p>
        {Math.abs(bal.net) < 0.01 ? (
          <>
            <p className="amount">0,00 €</p>
            <p className="subtext">Tout est à l'équilibre</p>
          </>
        ) : bal.net > 0 ? (
          <>
            <p className="amount">{fmt(bal.net)}</p>
            <p className="subtext">Manon doit à Valentin</p>
          </>
        ) : (
          <>
            <p className="amount">{fmt(Math.abs(bal.net))}</p>
            <p className="subtext">Valentin doit à Manon</p>
          </>
        )}
        <div className="breakdown">
          <div>
            <p>Manon doit (cumul)</p>
            <p>{fmt(bal.mOwesV)}</p>
          </div>
          <div>
            <p>Valentin doit (cumul)</p>
            <p>{fmt(bal.vOwesM)}</p>
          </div>
        </div>
      </div>

      <div className="grid-2">
        {[
          { who: "valentin", paid: vP },
          { who: "manon", paid: mP },
        ].map(({ who, paid }) => {
          const wu = U[who];
          return (
            <div key={who} className="card paid-summary-card" style={{ "--user-bg": wu.bg, "--user-col": wu.col }}>
              <p className="who-label">
                {wu.name} · {mfmt(latest)}
              </p>
              <p className="who-amount">{fmt(paid)}</p>
            </div>
          );
        })}
      </div>

      {catS.length > 0 && (
        <div className="card" style={{ "--user-col": u.col }}>
          <p className="section-label">Mes dépenses par catégorie</p>
          {catS.slice(0, 5).map(([cat, total]) => (
            <div key={cat} className="cat-row">
              <Ic n={CATS[cat]?.ic || "box"} sz={13} className="cat-icon" />
              <div className="bar-track">
                <div className="bar-fill" style={{ width: `${(total / maxC) * 100}%` }} />
              </div>
              <span className="cat-total">{fmt(total)}</span>
            </div>
          ))}
        </div>
      )}

      <div className="card">
        <p className="section-label">Dernières dépenses</p>
        {recent.map((e) => (
          <div key={e.id} className="recent-row">
            <div className="recent-icon-wrap" style={{ "--user-bg": U[e.paidBy].bg }}>
              <Ic n={CATS[e.cat]?.ic || "box"} sz={14} className="ic" style={{ color: U[e.paidBy].col }} />
            </div>
            <div className="recent-info">
              <p className="recent-desc">{e.desc}</p>
              <p className="recent-meta">
                {fdt(e.date)} · <span className="who" style={{ color: U[e.paidBy].col }}>{U[e.paidBy].name}</span>
              </p>
            </div>
            <p className="recent-amount">{fmt(e.amount)}</p>
          </div>
        ))}
        {recent.length === 0 && (
          <p style={{ color: "#bbb", fontSize: 13, textAlign: "center", margin: 0 }}>Aucune dépense</p>
        )}
      </div>

      {myT.length > 0 && (
        <div className="card" style={{ "--user-col": u.col }}>
          <p className="section-label">Mes tâches</p>
          {myT.map((t) => (
            <div key={t.id} className="my-task-row">
              <div className="dot" />
              <p className="title">{t.title}</p>
              {t.due && <span className="due">{fdt(t.due)}</span>}
            </div>
          ))}
        </div>
      )}

      {lastM && (
        <div className="card">
          <p className="section-label">Dernier message</p>
          <div className="last-message-card">
            <Av who={lastM.from} size={26} />
            <div>
              <p className="from" style={{ color: U[lastM.from].col }}>
                {U[lastM.from].name}
              </p>
              <p className="text">{lastM.text}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
