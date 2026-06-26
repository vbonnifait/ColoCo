export const U = {
  valentin: { name: "Valentin", full: "Valentin Bonnifait", col: "#2E7DD1", bg: "rgba(46,125,209,0.1)", av: "VB" },
  manon: { name: "Manon", full: "Manon Droyer", col: "#B84C7D", bg: "rgba(184,76,125,0.1)", av: "MD" },
};

export const CATS = {
  logement: { l: "Logement", ic: "home-2" },
  alimentation: { l: "Alimentation", ic: "shopping-cart" },
  charges: { l: "Charges", ic: "bolt" },
  transport: { l: "Transport", ic: "car" },
  loisirs: { l: "Loisirs", ic: "star" },
  sante: { l: "Santé", ic: "heart" },
  divers: { l: "Divers", ic: "package" },
};

export const RECURS = [
  { k: "once", l: "Unique" },
  { k: "weekly", l: "Hebdo" },
  { k: "biweekly", l: "Bi-hebdo" },
  { k: "monthly", l: "Mensuel" },
];

export const TABS = [
  { k: "dashboard", ic: "layout-dashboard", l: "Accueil" },
  { k: "expenses", ic: "receipt", l: "Dépenses" },
  { k: "messages", ic: "message-circle", l: "Messages" },
  { k: "tasks", ic: "list-check", l: "Tâches" },
  { k: "shopping", ic: "shopping-cart", l: "Courses" },
];

export const SPLIT_OPTIONS = [
  { k: "perso", l: "Pour moi seul" },
  { k: "equal", l: "Moitié-moitié" },
  { k: "valentin", l: "Valentin seul" },
  { k: "manon", l: "Manon seule" },
];

export const STORAGE_KEY = "coloco_vb_md_v1";

export const DEFAULT_EXPENSES = [
  { id: "e01", date: "2026-09-04", desc: "Crédit immobilier Castres", amount: 473, paidBy: "valentin", cat: "logement", split: { v: 473, m: 0 } },
  { id: "e02", date: "2026-09-04", desc: "Assurance habitation Castres", amount: 25, paidBy: "valentin", cat: "logement", split: { v: 25, m: 0 } },
  { id: "e03", date: "2026-09-04", desc: "Internet Castres", amount: 27, paidBy: "valentin", cat: "charges", split: { v: 27, m: 0 } },
  { id: "e04", date: "2026-09-04", desc: "Eau Castres", amount: 20, paidBy: "valentin", cat: "charges", split: { v: 20, m: 0 } },
  { id: "e05", date: "2026-09-04", desc: "Électricité Castres", amount: 100, paidBy: "valentin", cat: "charges", split: { v: 100, m: 0 } },
  { id: "e06", date: "2026-09-04", desc: "Forfait téléphone", amount: 20, paidBy: "valentin", cat: "divers", split: { v: 20, m: 0 } },
  { id: "e07", date: "2026-09-04", desc: "Alimentation / courses", amount: 200, paidBy: "valentin", cat: "alimentation", split: { v: 200, m: 0 } },
  { id: "e08", date: "2026-09-04", desc: "Loisirs / sorties", amount: 50, paidBy: "valentin", cat: "loisirs", split: { v: 50, m: 0 } },
  { id: "e09", date: "2026-10-01", desc: "Loyer Nantes – Valentin (TCC)", amount: 500, paidBy: "valentin", cat: "logement", split: { v: 500, m: 0 } },
  { id: "e10", date: "2026-10-04", desc: "Crédit immobilier Castres", amount: 473, paidBy: "valentin", cat: "logement", split: { v: 473, m: 0 } },
  { id: "e11", date: "2026-10-04", desc: "Assurance habitation Castres", amount: 25, paidBy: "valentin", cat: "logement", split: { v: 25, m: 0 } },
  { id: "e12", date: "2026-10-04", desc: "Internet Castres", amount: 27, paidBy: "valentin", cat: "charges", split: { v: 27, m: 0 } },
  { id: "e13", date: "2026-10-04", desc: "Eau Castres", amount: 20, paidBy: "valentin", cat: "charges", split: { v: 20, m: 0 } },
  { id: "e14", date: "2026-10-04", desc: "Électricité Castres", amount: 100, paidBy: "valentin", cat: "charges", split: { v: 100, m: 0 } },
  { id: "e15", date: "2026-10-10", desc: "Courses communes (semaine 1)", amount: 65, paidBy: "valentin", cat: "alimentation", split: { v: 32.5, m: 32.5 } },
  { id: "e16", date: "2026-10-04", desc: "Transport TAN Nantes (net CGI)", amount: 30, paidBy: "valentin", cat: "transport", split: { v: 30, m: 0 } },
  { id: "e17", date: "2026-10-04", desc: "Forfait téléphone", amount: 20, paidBy: "valentin", cat: "divers", split: { v: 20, m: 0 } },
  { id: "e18", date: "2026-10-04", desc: "Loisirs / sorties Nantes", amount: 100, paidBy: "valentin", cat: "loisirs", split: { v: 100, m: 0 } },
];

export const DEFAULT_MESSAGES = [
  { id: "m1", from: "valentin", text: "Bienvenue dans notre espace coloc ! 🏠 N'oublie pas de renseigner tes dépenses Manon 😊", ts: "2026-09-01T10:00:00" },
];

export const DEFAULT_TASKS = [
  { id: "t1", title: "Passer l'aspirateur", who: "valentin", due: "2026-10-07", recur: "weekly", done: false },
  { id: "t2", title: "Nettoyer les toilettes", who: "manon", due: "2026-10-07", recur: "weekly", done: false },
  { id: "t3", title: "Vider les poubelles", who: "valentin", due: "2026-10-06", recur: "biweekly", done: false },
  { id: "t4", title: "Nettoyer la salle de bain", who: "manon", due: "2026-10-10", recur: "weekly", done: false },
  { id: "t5", title: "Faire la vaisselle", who: null, due: null, recur: null, done: false },
  { id: "t6", title: "Acheter du liquide vaisselle", who: "manon", due: "2026-10-07", recur: null, done: false },
];

export const DEFAULT_SHOPPING = [
  { id: "s1", name: "Café", qty: "250 g", by: "valentin", done: false },
  { id: "s2", name: "Lait", qty: "2 L", by: "valentin", done: false },
  { id: "s3", name: "Papier toilette", qty: "6 rouleaux", by: "valentin", done: false },
  { id: "s4", name: "Lessive", qty: "1 boîte", by: "valentin", done: false },
  { id: "s5", name: "Huile d'olive", qty: "1 bouteille", by: "valentin", done: false },
];
