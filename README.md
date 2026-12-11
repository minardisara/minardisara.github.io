# Portfolio · Sara Minardi

Sito portfolio personale realizzato con **Angular**, pubblicato automaticamente su **GitHub Pages**.

🔗 **Sito:** https://minardisara.github.io 

## Caratteristiche

- Single page con sezioni: chi sono, esperienza, progetti (con filtro), competenze, contatti
- Contenuti separati dal codice: tutto si modifica in un unico file tipizzato
- Componenti standalone, signals e nuovo control flow (`@if`, `@for`)
- Tema chiaro/scuro automatico, layout responsive, attenzione all'accessibilità
- Deploy continuo con GitHub Actions a ogni push su `main`

## Avvio in locale

```bash
npm install
npm start        # http://localhost:4200
npm run build    # build di produzione in dist/portfolio/browser
```

## Come modificare i contenuti

| Cosa | Dove |
|---|---|
| Testi, esperienze, progetti, competenze, link | `src/app/data/portfolio-data.ts` |
| Struttura dei dati | `src/app/data/portfolio.model.ts` |
| Colori e stile globale | `src/styles.scss` (variabili in `:root`) |
| Singole sezioni | `src/app/sections/` |

Per aggiungere un progetto, aggiungi un oggetto all'array `projects`.
I campi `problem`, `solution` e `result` compaiono solo quando non iniziano con `TODO`.

## Pubblicazione

1. Il repository si chiama `minardisara.github.io`
2. Su GitHub: **Settings → Pages → Source → GitHub Actions**
3. A ogni `git push` su `main` il workflow `.github/workflows/deploy.yml` compila e pubblica il sito
