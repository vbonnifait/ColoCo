export const fmt = (n) => (+(n || 0)).toFixed(2).replace(".", ",") + " €";

export const fdt = (d) =>
  d ? new Date(d + "T12:00:00").toLocaleDateString("fr-FR", { day: "2-digit", month: "short" }) : "—";

export const fdts = (ts) =>
  new Date(ts).toLocaleDateString("fr-FR", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" });

export const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

export const tod = () => new Date().toISOString().split("T")[0];

export const nowt = () => new Date().toISOString();

export const mkey = (d) => d?.slice(0, 7) || "";

export const mfmt = (m) => {
  try {
    const [y, mo] = m.split("-");
    return new Date(+y, +mo - 1).toLocaleDateString("fr-FR", { month: "long", year: "numeric" });
  } catch {
    return m;
  }
};

export function calcBal(e = []) {
  let mV = 0,
    vM = 0;
  e.forEach((x) => {
    if (x.paidBy === "valentin") mV += +(x.split?.m || 0);
    if (x.paidBy === "manon") vM += +(x.split?.v || 0);
  });
  return { mOwesV: mV, vOwesM: vM, net: mV - vM };
}
