import { useEffect, useState } from "react";
import { STORAGE_KEY, DEFAULT_EXPENSES, DEFAULT_MESSAGES, DEFAULT_TASKS, DEFAULT_SHOPPING } from "../data/constants.js";

export function usePersistedState() {
  const [exp, setExp] = useState(DEFAULT_EXPENSES);
  const [msgs, setMsgs] = useState(DEFAULT_MESSAGES);
  const [tasks, setTasks] = useState(DEFAULT_TASKS);
  const [shop, setShop] = useState(DEFAULT_SHOPPING);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      const d = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (d) {
        if (d.exp?.length) setExp(d.exp);
        if (d.msgs?.length) setMsgs(d.msgs);
        if (d.tasks?.length) setTasks(d.tasks);
        if (d.shop?.length) setShop(d.shop);
      }
    } catch {
      // ignore corrupted storage
    }
  }, []);

  useEffect(() => {
    const t = setTimeout(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ exp, msgs, tasks, shop }));
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
      } catch {
        // storage unavailable (private mode, quota, etc.)
      }
    }, 700);
    return () => clearTimeout(t);
  }, [exp, msgs, tasks, shop]);

  return { exp, setExp, msgs, setMsgs, tasks, setTasks, shop, setShop, saved };
}
