# ORBIT 1.15.5 — Modèles & outils IA

À la demande de l'utilisateur, un cinquième bouton principal **Modèles IA** ouvre une veille des fournisseurs, modèles, produits et déploiements. Il complète L'essentiel, Horizons, Signal et Bibliothèque. Les nouveautés commerciales restent séparées des fiches de connaissances et des preuves empiriques.

## Consultation

Point de situation sourcé, repères par écosystème, puis nouveautés filtrables par fournisseur, type et recherche. Les dates de publication, dates d'effet annoncées et dates de vérification sont distinctes. Les états Disponible, Préversion/bêta, Déploiement progressif, Annoncé, Retrait annoncé et À confirmer décrivent les sources à la date de l'édition, pas l'état observé sur le compte de l'utilisateur.

Première couverture : OpenAI/ChatGPT, Anthropic/Claude, Google/Gemini, DeepSeek, Copilot. Microsoft 365 Copilot et GitHub Copilot sont explicitement différenciés. Copilot est une famille de produits et d'intégrations ; Claude et Gemini désignent également des applications et des modèles. Une disponibilité API n'implique pas une disponibilité dans l'application ni dans une organisation donnée.

Le bouton Actualiser recharge les éditions publiées, sans lancer une recherche web depuis le site. Chargement public sans cache à l'ouverture, catalogue `models/index.json`, éditions `orbit-model-watch-1`, schéma `docs/schemas/model-watch.schema.json`. En cas d'échec, le dernier ensemble chargé dans la session est conservé et un message est affiché. Pas de garantie de disponibilité hors ligne ni de suivi en temps réel.

## Protocole de veille intégré

1. Consulter les archives pour éviter de traiter plusieurs fois la même annonce. Conserver les identifiants d'événements stables. Ne pas compter un récapitulatif et le lancement qu'il reprend comme deux nouveautés indépendantes.
2. Chercher les annonces, changelogs, notes de version, documentation d'accès, system/model cards et politiques de retrait officiels. Réserver médias et évaluations indépendantes à la contextualisation, en les identifiant distinctement. Aucun résultat indépendant n'est inféré d'une communication commerciale.
3. Suivre nouvelles versions, fonctions applicatives, outils/agents, interfaces API, accessibilité, régions et langues documentées, restrictions, sécurité et retraits. Ajouter d'autres fournisseurs pertinents lorsque les sources le justifient ; étendre le schéma et la liste de domaines autorisés en conséquence, sans inventer une couverture.
4. Vérifier la date, le nom exact, la surface produit, le statut et les conditions. Pour le Canada/Québec, signaler ce qui est établi et ce qui reste à confirmer. Ne pas transformer un déploiement mondial annoncé ou une bêta en activation observée sur tous les comptes.
5. Expliquer en français ce que la nouveauté change et ce qu'il faut tester pour le travail, les compétences, les RH ou les organisations. Séparer cette lecture ORBIT des affirmations du fournisseur. Ne pas produire un classement universel, un rendement ou un conseil d'achat sans comparaison adéquate.
6. Pour les prix, contextes, modalités et benchmarks, ne reprendre que des valeurs utiles, datées et vérifiées avec leur unité, surface et protocole. En l'absence de ces vérifications, ne pas donner de valeurs approximatives ou mélanger les plateformes.
7. Publier un bilan autonome, les repères sélectifs et les événements dans une nouvelle édition ; préserver les archives. Si aucune nouveauté solide n'est trouvée, garder les repères datés et expliciter l'absence de résultat, sans affirmer qu'il n'existe aucune annonce.
8. Valider schéma, dates, cohérence des références, domaines officiels, chemins de fichiers et déploiement avant d'annoncer une publication. Le navigateur du site ne doit ni exécuter des outils fournisseur ni contenir une clé API.

La tâche ORBIT récurrente et le moteur de demandes incluent ce volet. La cadence de la tâche existante est conservée ; une mise à jour de prompt ne garantit pas à elle seule une publication GitHub lors de chaque exécution.

## Première édition — 7 décembre 2026

Douze événements et repères couvrant cinq écosystèmes. Sélection principalement de novembre et début décembre, avec un repère DeepSeek d'octobre explicitement identifié comme tel. Les dernières entrées retrouvées dans les sources consultées ne garantissent pas l'exhaustivité de toutes les annonces. Sources primaires consultées : annonces de lancement OpenAI, Anthropic et Google ; journaux ChatGPT, modèles OpenAI, Claude et DeepSeek ; récapitulatif officiel Microsoft et annonce de retrait GitHub. Liens, dates, périmètres et accès sont conservés dans le JSON.

Aucune comparaison expérimentale ni vérification sur le tenant de l'utilisateur. Les conditions commerciales, la résidence des données et la conformité des offres ne sont pas évaluées ici. Le Copilot grand public n'est pas intégralement couvert dans cette première sélection.

## Fusion des horizons

Travail et Travailleur sont regroupés sous **Travail & compétences**. La sélection utilise l'union des étiquettes historiques `travail augmenté` et `travailleur augmenté`, chaque fiche une seule fois. Aucun changement aux fiches ou aux clés de stockage. L'ancien identifiant d'horizon `travailleur` reste un alias de lecture de `travail`. Emploi & métiers et RH restent distincts ; Régulateurs financiers reste premier. Huit horizons au total.

## Validation

`NODE_PATH=/tmp/orbit-dom/node_modules node scripts/test-model-watch.cjs`

`NODE_PATH=/tmp/orbit-dom/node_modules node scripts/test-consultation.cjs`

`python scripts/validate-model-watch.py`

Les tests de synchronisation des connaissances, de Signal et des éditoriaux restent applicables.
