import { useState } from "react";
import { U, CATS, SPLIT_OPTIONS } from "../data/constants.js";
import { fmt, fdt, uid, tod, mkey, mfmt } from "../utils/format.js";
import { Chip, ABt, Pill, Ic } from "./Common.jsx";

export default function Expenses({ exp, setExp, user, u, bal }) {
  const [fMo, setFMo] = useState("");
  const [open, setOpen] = useState(false);
  const [form, setF] = useState({ desc: "", amount: "", paidBy: user, cat: "divers", split: "perso", date: tod() });
  const sf = (k, v) => setF((f) => ({ ...f, [k]: v }));

  const months = [...new Set(exp.map((e) => mkey(e.date)))].sort().reverse();
  const active = fMo || months[0] || tod().slice(0, 7);
  const shown = exp.filter((e) => mkey(e.date) === active).sort((a, b) => b.date.localeCompare(a.date));
  const totV = shown.filter((e) => e.paidBy === "valentin").reduce((s, e) => s + e.amount, 0);
  const totM = shown.filter((e) => e.paidBy === "manon").reduce((s, e) => s + e.amount, 0);

  const doAdd = () => {
    const amt = parseFloat(form.amount);
    if (!form.desc.trim() || !amt || isNaN(amt)) return;
    let s = { v: 0, m: 0 };
    if (form.split === "perso") s = form.paidBy === "valentin" ? { v: amt, m: 0 } : { v: 0, m: amt };
    if (form.split === "equal") s = { v: amt / 2, m: amt / 2 };
    if (form.split === "valentin") s = { v: amt, m: 0 };
    if (form.split === "manon") s = { v: 0, m: amt };
    setExp((p) => [...p, { id: uid(), date: form.date, desc: form.desc.trim(), amount: amt, paidBy: form.paidBy, cat: form.cat, split: s }]);
    setF({ desc: "", amount: "", paidBy: user, cat: "divers", split: "perso", date: tod() });
    setOpen(false);
  };

  const settle = () => {
    if (Math.abs(bal.net) < 0.01) return;
    const a = parseFloat(Math.abs(bal.net).toFixed(2));
    const pb = bal.net > 0 ? "manon" : "valentin";
    const sp = bal.net > 0 ? { v: a, m: 0 } : { v: 0, m: a };
    setExp((p) => [
      ...p,
      { id: uid(), date: tod(), desc: `Règlement ${bal.net > 0 ? "Manon → Valentin" : "Valentin → Manon"}`, amount: a, paidBy: pb, cat: "divers", split: sp },
    ]);
  };

  const del = (id) => setExp((p) => p.filter((e) => e.id !== id));

  return (
    <div className="tab-panel">
      <div className="card balance-bar">
        <div>
          <span className="field-label">Solde coloc</span>
          {Math.abs(bal.net) < 0.01 ? (
            <p className="balance-status" style={{ color: "#2d8a4e" }}>Équilibré</p>
          ) : bal.net > 0 ? (
            <p className="balance-status" style={{ color: U.valentin.col }}>Manon doit {fmt(bal.net)}</p>
          ) : (
            <p className="balance-status" style={{ color: U.manon.col }}>Valentin doit {fmt(Math.abs(bal.net))}</p>
          )}
        </div>
        <div className="actions">
          {Math.abs(bal.net) >= 0.01 && (
            <ABt onClick={settle} ghost={true}>
              <Ic n="arrows-exchange" sz={13} />
              Solder
            </ABt>
          )}
          <ABt onClick={() => setOpen(!open)} col={u.col}>
            <Ic n={open ? "x" : "plus"} sz={13} style={{ color: "#fff" }} />
            {open ? " Annuler" : " Ajouter"}
          </ABt>
        </div>
      </div>

      {open && (
        <div className="card">
          <div className="new-expense-form">
            <p className="form-title">Nouvelle dépense</p>
            <input value={form.desc} onChange={(e) => sf("desc", e.target.value)} placeholder="Description…" className="input" autoFocus />
            <div className="row">
              <input value={form.amount} onChange={(e) => sf("amount", e.target.value)} type="number" step="0.01" placeholder="Montant €" className="input" />
              <input value={form.date} onChange={(e) => sf("date", e.target.value)} type="date" className="input" />
            </div>
            <div>
              <span className="field-label">Payé par</span>
              <div className="option-row">
                {Object.entries(U).map(([k, v]) => (
                  <button
                    key={k}
                    onClick={() => sf("paidBy", k)}
                    className={`option-btn${form.paidBy === k ? " selected" : ""}`}
                    style={{ "--opt-col": v.col, "--opt-bg": v.bg }}
                  >
                    {v.name}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <span className="field-label">Répartition</span>
              <div className="split-grid">
                {SPLIT_OPTIONS.map(({ k, l }) => (
                  <button
                    key={k}
                    onClick={() => sf("split", k)}
                    className={`option-btn${form.split === k ? " selected" : ""}`}
                    style={{ "--opt-col": u.col, "--opt-bg": u.bg }}
                  >
                    {l}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <span className="field-label">Catégorie</span>
              <div className="cat-grid">
                {Object.entries(CATS).map(([k, v]) => (
                  <button
                    key={k}
                    onClick={() => sf("cat", k)}
                    className={`cat-btn${form.cat === k ? " selected" : ""}`}
                    style={{ "--opt-col": u.col, "--opt-bg": u.bg }}
                  >
                    <Ic n={v.ic} sz={14} />
                    <span>{v.l}</span>
                  </button>
                ))}
              </div>
            </div>
            <button onClick={doAdd} className="primary-btn" style={{ "--user-col": u.col }}>
              Ajouter la dépense
            </button>
          </div>
        </div>
      )}

      <div className="scroll-row">
        {months.map((m) => (
          <Pill key={m} active={m === active} col={u.col} bg={u.bg} onClick={() => setFMo(m === fMo ? "" : m)}>
            {mfmt(m)}
          </Pill>
        ))}
      </div>

      <div className="grid-2">
        <div className="card totals-card valentin">
          <p>Valentin</p>
          <p>{fmt(totV)}</p>
        </div>
        <div className="card totals-card manon">
          <p>Manon</p>
          <p>{fmt(totM)}</p>
        </div>
      </div>

      <div className="list-col">
        {shown.map((e) => (
          <div key={e.id} className="card expense-row">
            <div className="icon-wrap" style={{ "--user-bg": U[e.paidBy].bg }}>
              <Ic n={CATS[e.cat]?.ic || "box"} sz={14} style={{ color: U[e.paidBy].col }} />
            </div>
            <div className="info">
              <p className="desc">{e.desc}</p>
              <div className="meta">
                <span className="date">{fdt(e.date)}</span>
                <Chip who={e.paidBy} />
                {(e.split?.m || 0) > 0 && (e.split?.v || 0) > 0 && <span className="badge-shared">Partagé</span>}
              </div>
            </div>
            <div className="amount-col">
              <p className="amount">{fmt(e.amount)}</p>
              {(e.split?.m || 0) > 0 && (e.split?.v || 0) > 0 && (
                <p className="split-detail">V:{fmt(e.split.v)} M:{fmt(e.split.m)}</p>
              )}
            </div>
            <button onClick={() => del(e.id)} className="icon-btn">
              <Ic n="trash" sz={13} />
            </button>
          </div>
        ))}
        {shown.length === 0 && (
          <div className="empty-state">
            <Ic n="receipt" sz={28} />
            <p>Aucune dépense ce mois</p>
          </div>
        )}
      </div>
    </div>
  );
}
