import { useState } from "react";
import { U, TABS } from "./data/constants.js";
import { calcBal } from "./utils/format.js";
import { usePersistedState } from "./hooks/usePersistedState.js";
import { Ic } from "./components/Common.jsx";
import Dashboard from "./components/Dashboard.jsx";
import Expenses from "./components/Expenses.jsx";
import Messages from "./components/Messages.jsx";
import Tasks from "./components/Tasks.jsx";
import Shopping from "./components/Shopping.jsx";

export default function App() {
  const [user, setUser] = useState("valentin");
  const [tab, setTab] = useState("dashboard");
  const { exp, setExp, msgs, setMsgs, tasks, setTasks, shop, setShop, saved } = usePersistedState();

  const u = U[user];
  const bal = calcBal(exp);
  const p = { exp, setExp, msgs, setMsgs, tasks, setTasks, shop, setShop, user, u, bal };

  return (
    <div className="app">
      <div className="app-header" style={{ "--user-col": u.col }}>
        <div className="brand">
          <Ic n="home-2" sz={19} className="brand-icon" />
          <div>
            <p className="brand-title">ColoCo</p>
            <p className="brand-subtitle">Nantes 2026–2027</p>
          </div>
        </div>
        <div className="header-right">
          {saved && <span className="saved-badge">✓ Sauvegardé</span>}
          <div className="user-switcher">
            {Object.entries(U).map(([k, v]) => (
              <button key={k} onClick={() => setUser(k)} className={user === k ? "active" : ""}>
                {v.av}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="app-tabs" style={{ "--user-col": u.col }}>
        {TABS.map((t) => (
          <button key={t.k} onClick={() => setTab(t.k)} className={tab === t.k ? "active" : ""}>
            <Ic n={t.ic} sz={17} className="tab-icon" />
            <span className="tab-label">{t.l}</span>
          </button>
        ))}
      </div>

      <div className="app-body">
        {tab === "dashboard" && <Dashboard {...p} />}
        {tab === "expenses" && <Expenses {...p} />}
        {tab === "messages" && <Messages {...p} />}
        {tab === "tasks" && <Tasks {...p} />}
        {tab === "shopping" && <Shopping {...p} />}
      </div>

      <div className="app-footer">Données sauvegardées localement sur cet appareil · Nécessite une connexion internet</div>
    </div>
  );
}
