import { useState } from "react";
import { U, RECURS } from "../data/constants.js";
import { uid, fdt } from "../utils/format.js";
import { Chip, ABt, Pill, Ic } from "./Common.jsx";

const FILTERS = [
  { k: "all", l: "Tout" },
  { k: "mine", l: "Les miennes" },
  { k: "todo", l: "À faire" },
  { k: "done", l: "Faites" },
];

export default function Tasks({ tasks, setTasks, user, u }) {
  const [fil, setFil] = useState("todo");
  const [open, setOpen] = useState(false);
  const [form, setF] = useState({ title: "", who: user, due: "", recur: "once" });

  const shown = tasks.filter((t) => (fil === "mine" ? t.who === user : fil === "todo" ? !t.done : fil === "done" ? t.done : true));
  const cnt = (w) => tasks.filter((t) => !t.done && (w ? t.who === w : true)).length;

  const doAdd = () => {
    if (!form.title.trim()) return;
    setTasks((p) => [
      ...p,
      { id: uid(), title: form.title.trim(), who: form.who || null, due: form.due || null, recur: form.recur === "once" ? null : form.recur, done: false },
    ]);
    setF({ title: "", who: user, due: "", recur: "once" });
    setOpen(false);
  };

  const toggle = (id) => setTasks((p) => p.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  const del = (id) => setTasks((p) => p.filter((t) => t.id !== id));

  return (
    <div className="tab-panel">
      <div className="grid-4">
        {[
          { l: "Total", c: "#555", v: cnt(null) },
          { l: "À moi", c: u.col, v: cnt(user) },
          { l: "Valentin", c: U.valentin.col, v: cnt("valentin") },
          { l: "Manon", c: U.manon.col, v: cnt("manon") },
        ].map((x) => (
          <div key={x.l} className="card stat-card">
            <p className="stat-value" style={{ color: x.c }}>{x.v}</p>
            <p className="stat-label">{x.l}</p>
          </div>
        ))}
      </div>

      <div className="tasks-toolbar">
        <div className="filters">
          {FILTERS.map(({ k, l }) => (
            <Pill key={k} active={fil === k} col={u.col} bg={u.bg} onClick={() => setFil(k)}>
              {l}
            </Pill>
          ))}
        </div>
        <ABt onClick={() => setOpen(!open)} col={u.col}>
          <Ic n={open ? "x" : "plus"} sz={13} style={{ color: "#fff" }} />
          {open ? " Annuler" : " Ajouter"}
        </ABt>
      </div>

      {open && (
        <div className="card">
          <div className="new-task-form">
            <input value={form.title} onChange={(e) => setF((f) => ({ ...f, title: e.target.value }))} placeholder="Titre de la tâche…" className="input" autoFocus />
            <div>
              <span className="field-label">Assignée à</span>
              <div className="assignee-grid">
                <button
                  onClick={() => setF((f) => ({ ...f, who: null }))}
                  className={`option-btn unassigned${!form.who ? " selected" : ""}`}
                >
                  Non assigné
                </button>
                {Object.entries(U).map(([k, v]) => (
                  <button
                    key={k}
                    onClick={() => setF((f) => ({ ...f, who: k }))}
                    className={`option-btn${form.who === k ? " selected" : ""}`}
                    style={{ "--opt-col": v.col, "--opt-bg": v.bg }}
                  >
                    {v.name}
                  </button>
                ))}
              </div>
            </div>
            <div className="row">
              <div>
                <span className="field-label">Échéance</span>
                <input value={form.due} onChange={(e) => setF((f) => ({ ...f, due: e.target.value }))} type="date" className="input" />
              </div>
              <div>
                <span className="field-label">Récurrence</span>
                <div className="recur-grid">
                  {RECURS.map(({ k, l }) => (
                    <button
                      key={k}
                      onClick={() => setF((f) => ({ ...f, recur: k }))}
                      className={`recur-btn${form.recur === k ? " selected" : ""}`}
                      style={{ "--opt-col": u.col, "--opt-bg": u.bg }}
                    >
                      {l}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <button onClick={doAdd} className="primary-btn" style={{ "--user-col": u.col }}>
              Créer la tâche
            </button>
          </div>
        </div>
      )}

      <div className="list-col">
        {shown.map((t) => {
          const ri = RECURS.find((r) => r.k === t.recur);
          return (
            <div key={t.id} className={`card task-row${t.done ? " done" : ""}`} style={{ "--user-col": u.col }}>
              <button onClick={() => toggle(t.id)} className={`checkbox-circle${t.done ? " done" : ""}`}>
                {t.done && <Ic n="check" sz={12} style={{ color: "#fff" }} />}
              </button>
              <div className="info">
                <p className="title">{t.title}</p>
                <div className="meta">
                  {t.who ? <Chip who={t.who} /> : <span className="unassigned">Non assigné</span>}
                  {t.due && <span className="due">{fdt(t.due)}</span>}
                  {ri && <span className="badge-shared">{ri.l}</span>}
                </div>
              </div>
              <button onClick={() => del(t.id)} className="icon-btn">
                <Ic n="trash" sz={13} />
              </button>
            </div>
          );
        })}
        {shown.length === 0 && (
          <div className="empty-state">
            <Ic n="list-check" sz={28} />
            <p>Aucune tâche ici</p>
          </div>
        )}
      </div>
    </div>
  );
}
