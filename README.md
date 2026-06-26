# ColoCo

Application de gestion de colocation (dépenses partagées, messages, tâches, courses) pour Valentin & Manon.

## Stack

- React 18 + Vite
- Aucun backend : les données sont persistées dans le `localStorage` du navigateur (clé `coloco_vb_md_v1`)

## Structure

```
src/
  components/   composants UI (Dashboard, Expenses, Messages, Tasks, Shopping, Common)
  data/          constantes & jeux de données par défaut
  hooks/         usePersistedState (lecture/écriture localStorage)
  styles/        feuilles CSS séparées par domaine (layout, dashboard, expenses, ...)
  utils/         fonctions de formatage et de calcul de solde
  App.jsx        coquille de l'application (header, onglets)
  main.jsx       point d'entrée
```

## Développement

```bash
npm install
npm run dev
```

## Build de production

```bash
npm run build
npm run preview   # tester le build localement
```

Le dossier `dist/` généré est statique : il peut être déployé sur Netlify, Vercel, GitHub Pages, ou tout hébergeur de fichiers statiques.

## Limite importante

Les données sont stockées **localement, dans le navigateur de chaque appareil**. Valentin et Manon ne partagent pas automatiquement leurs données s'ils utilisent des appareils différents — chacun voit sa propre copie locale. Pour un partage réel entre les deux comptes, il faudrait ajouter un backend (ex: base de données + API) pour synchroniser l'état entre appareils.
