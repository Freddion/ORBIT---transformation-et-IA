# ORBIT 1.5
Publier index.html et editions/index.json via GitHub Pages. Catalogue initial vide. Ajouter chaque édition dans editions/ puis ajouter {"id":"identifiant stable","path":"nom-fichier.json"} au tableau editions du catalogue. Les fiches utilisent le format ORBIT existant. Ne publier que des données publiques. Ne jamais déposer de clé API ou de sauvegarde personnelle.

## ORBIT 1.15.1 — Signal

La section Signal propose une veille des grands médias mondiaux, canadiens et québécois, avec un éditorial sourcé, des filtres et des archives. Le catalogue `signals/index.json` est indépendant du registre de connaissances. Protocole et limites : [docs/SIGNAL.md](docs/SIGNAL.md).

Validation : `node scripts/test-public-content-sync.cjs`, `node scripts/test-signal.cjs`, `python scripts/validate-signal.py`.
