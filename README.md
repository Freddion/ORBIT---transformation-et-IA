# ORBIT 1.15.5
Publier index.html et editions/index.json via GitHub Pages. Ajouter chaque édition dans editions/ puis ajouter {"id":"identifiant stable","path":"nom-fichier.json"} au tableau editions du catalogue. Les fiches utilisent le format ORBIT existant. Ne publier que des données publiques. Ne jamais déposer de clé API ou de sauvegarde personnelle.

## ORBIT 1.15.1 — Signal

La section Signal propose une veille des grands médias mondiaux, canadiens et québécois, avec un éditorial sourcé, des filtres et des archives. Le catalogue `signals/index.json` est indépendant du registre de connaissances. Protocole et limites : [docs/SIGNAL.md](docs/SIGNAL.md).

Validation : `node scripts/test-public-content-sync.cjs`, `node scripts/test-signal.cjs`, `python scripts/validate-signal.py`.

## ORBIT 1.15.2 — Consultation simplifiée

Quatre sections de lecture : L’essentiel, Horizons, Signal, Bibliothèque. Les éditoriaux rejoignent L’essentiel ; RADAR devient une sélection de la bibliothèque ; analyses et gestion sont accessibles par Outils. Les horizons Canada et Québec sont distincts. Données et archives conservées. Voir [docs/CONSULTATION.md](docs/CONSULTATION.md).

## ORBIT 1.15.3 — Éditorial de bilan

Une nouvelle Perspective extrait les enseignements de 23 fiches et explicite quatre questions RH. Le bilan est directement lisible dans L’essentiel. Les archives sont conservées ; protocole de production : [docs/EDITORIAL.md](docs/EDITORIAL.md). Validation : `python scripts/validate-editorials.py`.

## ORBIT 1.15.4 — IA et régulateurs financiers

Veille centrée sur l’IA. Horizons → Régulateurs financiers : marchés financiers, assurances, courtage hypothécaire et repères transversaux. Trois dossiers primaires ajoutés, 50 fiches disponibles. Signal recentré avec conservation de l’archive initiale. Voir [docs/SCOPE.md](docs/SCOPE.md) et [docs/REGULATEURS-IA.md](docs/REGULATEURS-IA.md).

## ORBIT 1.15.5 — Modèles IA et Travail & compétences

Nouveau bouton Modèles IA : bilan et nouveautés sourcées de cinq écosystèmes, dans un catalogue indépendant `models/index.json`. Fusion de Travail et Travailleur, sans modifier les fiches. Régulateurs financiers reste premier. Protocole : [docs/MODELS.md](docs/MODELS.md).
