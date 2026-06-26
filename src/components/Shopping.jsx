import { useState } from "react";
import { uid } from "../utils/format.js";
import { Chip, Ic } from "./Common.jsx";

export default function Shopping({ shop, setShop, user, u }) {
  const [name, setName] = useState("");
  const [qty, setQty] = useState("");

  const doAdd = () => {
    if (!name.trim()) return;
    setShop((p) => [...p, { id: uid(), name: name.trim(), qty: qty.trim(), by: user, done: false }]);
    setName("");
    setQty("");
  };

  const toggle = (id) => setShop((p) => p.map((i) => (i.id === id ? { ...i, done: !i.done } : i)));
  const del = (id) => setShop((p) => p.filter((i) => i.id !== id));
  const clearDone = () => setShop((p) => p.filter((i) => !i.done));

  const todo = shop.filter((i) => !i.done);
  const done = shop.filter((i) => i.done);

  return (
    <div className="tab-panel">
      <div className="card">
        <div className="add-item-form">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && doAdd()}
            placeholder="Ajouter un article…"
            className="input name-input"
          />
          <input value={qty} onChange={(e) => setQty(e.target.value)} placeholder="Qté" className="input qty-input" />
          <button onClick={doAdd} className="add-btn" style={{ "--user-col": u.col }}>
            <Ic n="plus" sz={15} />
          </button>
        </div>
      </div>

      <div className="shopping-summary">
        <p>{todo.length} article{todo.length !== 1 ? "s" : ""} à acheter</p>
        {done.length > 0 && (
          <button onClick={clearDone} className="clear-done-btn">
            Supprimer les cochés ({done.length})
          </button>
        )}
      </div>

      <div className="list-col">
        {todo.map((item) => (
          <div key={item.id} className="card shop-item-row">
            <button onClick={() => toggle(item.id)} className="check" />
            <div className="info">
              <p className="name">{item.name}</p>
              {item.qty && <p className="qty">{item.qty}</p>}
            </div>
            <div className="right">
              <Chip who={item.by} />
              <button onClick={() => del(item.id)} className="icon-btn">
                <Ic n="trash" sz={13} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {done.length > 0 && (
        <div>
          <p className="done-section-label">Dans le panier</p>
          <div className="list-col">
            {done.map((item) => (
              <div key={item.id} className="card shop-item-row done" style={{ "--user-col": u.col }}>
                <button onClick={() => toggle(item.id)} className="check">
                  <Ic n="check" sz={11} />
                </button>
                <p className="name">{item.name}{item.qty ? ` (${item.qty})` : ""}</p>
                <button onClick={() => del(item.id)} className="icon-btn">
                  <Ic n="trash" sz={13} />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {shop.length === 0 && (
        <div className="empty-state">
          <Ic n="shopping-cart" sz={28} />
          <p>Liste de courses vide</p>
        </div>
      )}
    </div>
  );
}
