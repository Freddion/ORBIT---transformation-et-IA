# ORBIT 1.15.2 — Consultation simplifiée

Cette révision réorganise les options de lecture, sans nouvelle section principale ni modification des connaissances. Elle ne correspond pas à la livraison Evidence 1.16 de la feuille de route.

## Quatre destinations

- **L’essentiel** : éditorial Perspective avec synthèse visible, texte complet et références dépliables, questions permanentes pour les RH, accès Signal. Les archives, la comparaison longitudinale et les lectures suivies restent accessibles dans cette section. Les questions RH sont des pistes de réflexion ORBIT, pas des constats empiriques ni des recommandations universelles.
- **Horizons** : Monde, Canada et Québec distincts, Organisation, Travail, Travailleur, RH, Emploi et métiers. La classification utilise exclusivement les champs existants. Les contextes sont cumulables : une fiche peut apparaître au Canada et au Québec si les deux étiquettes sont présentes. Aucune géographie n'est déduite silencieusement.
- **Signal** : sélection médiatique, éditorial et archives inchangés.
- **Bibliothèque** : recherche, institutions, axes, sélection toutes/RADAR/non lues/favoris. Les résultats donnent d'abord le résumé puis la fiche complète dépliable. Le filtre RADAR donne accès aux échéances. Carte, comparaison et vues historiques sont proposés dans Approfondir la recherche.

Les quatre destinations occupent la navigation latérale et les quatre boutons de navigation mobile. Outils reste accessible dans l'entête sur toutes les tailles d'écran. Les destinations historiques internes restent traitées : Perspective rejoint L'essentiel ; les vues RADAR et échéances se rattachent à la Bibliothèque ; les outils conservent un retour à la lecture. Aucun renommage de clé de stockage ou de champ JSON.

## Options secondaires

Outils regroupe Mon espace, Alimenter et gérer, Analyses avancées. Studio, registre, éditions, synchronisation, sauvegardes et import restent disponibles. Nouvelle fiche et préparation d'un éditorial sont déplacés dans Studio. Les analyses sont aussi accessibles en approfondissement depuis Horizons et Bibliothèque. L'interface principale ne présente plus Perspective, Intelligence, RADAR et Studio comme destinations concurrentes de lecture.

L'essentiel réutilise le contenu des éditoriaux publiés sans inventer de synthèse automatique ni de comparaison de vitesse. Les questions RH sont stables ; leurs références viennent des sections explicitement liées aux RH, au travailleur ou aux parcours dans l'éditorial sélectionné. Les archives restent consultables et la date de l'éditorial affichée. Une absence de données ou un échec de chargement doit rester explicite.

## Architecture et validation

`assets/consultation.js` est le routeur final des quatre destinations. Il appelle directement leurs vues, sans empiler les anciens routeurs de navigation. Les outils historiques utilisent le rendu historique conservé. `assets/signal.js` garde la logique de chargement et le protocole Signal, son ancienne surcharge de navigation est retirée. `assets/consultation.css` adapte l'entête et la lecture mobile.

Les catalogues, les éditions, les schémas, les archives, les préférences locales et la veille récurrente ne sont pas modifiés. La synchronisation du corpus garde son comportement existant ; Signal et Perspective restent chargés depuis leurs catalogues publics. Cette livraison ne déclenche aucune nouvelle recherche documentaire.

Contrôles : tests de synchronisation réels, tests Signal, filtres et navigation de consultation, schéma Signal, puis vérification des fichiers publiés et du parcours dans le navigateur. Ne pas assimiler les tests DOM à un essai sur le téléphone personnel de l'utilisateur.

Test DOM reproductible : installer `linkedom` dans un répertoire temporaire, puis lancer `NODE_PATH=/tmp/orbit-dom/node_modules node scripts/test-consultation.cjs`. Cette dépendance de test n’est pas chargée par le site.

Depuis 1.15.3 : le bilan éditorial complet est visible directement ; les questions RH peuvent être spécifiques et sourcées via le champ facultatif `hrQuestions`. Les anciennes archives restent compatibles. Protocole : [EDITORIAL.md](EDITORIAL.md).

Depuis 1.15.4 : un neuvième horizon, Régulateurs financiers, avec trois domaines spécifiques et une sélection Transversal. La navigation principale reste à quatre destinations. Voir [REGULATEURS-IA.md](REGULATEURS-IA.md) et [SCOPE.md](SCOPE.md).

Depuis 1.15.5, à la demande de l’utilisateur : cinquième destination principale Modèles IA et fusion Travail/Travailleur sous Travail & compétences. Les huit horizons gardent Régulateurs financiers en premier ; Emploi & métiers et RH restent distincts. Voir [MODELS.md](MODELS.md).
