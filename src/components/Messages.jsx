import { useEffect, useRef, useState } from "react";
import { uid, nowt, fdts } from "../utils/format.js";
import { Av, Ic } from "./Common.jsx";

export default function Messages({ msgs, setMsgs, user, u }) {
  const [text, setText] = useState("");
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [msgs]);

  const send = () => {
    if (!text.trim()) return;
    setMsgs((p) => [...p, { id: uid(), from: user, text: text.trim(), ts: nowt() }]);
    setText("");
  };

  return (
    <div className="tab-panel">
      <div className="messages-list">
        {msgs.map((m) => {
          const isMe = m.from === user;
          return (
            <div key={m.id} className={`message-row${isMe ? " me" : ""}`} style={{ "--user-col": u.col }}>
              <Av who={m.from} size={26} />
              <div className="bubble-col">
                <div className="message-bubble">{m.text}</div>
                <p className="message-time">{fdts(m.ts)}</p>
              </div>
            </div>
          );
        })}
        {msgs.length === 0 && (
          <div className="empty-state">
            <Ic n="message-circle" sz={28} />
            <p>Démarrez la conversation</p>
          </div>
        )}
        <div ref={endRef} />
      </div>
      <div className="card message-input-bar">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && send()}
          placeholder={`Message de ${u.name}…`}
          className="input"
        />
        <button onClick={send} className="send-btn" style={{ "--user-col": u.col }}>
          <Ic n="send" sz={13} style={{ color: "#fff" }} />
          Envoyer
        </button>
      </div>
    </div>
  );
}
