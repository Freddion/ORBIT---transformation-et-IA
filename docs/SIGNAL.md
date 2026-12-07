# ORBIT 1.15.1 — Signal

Signal ajoute une lecture médiatique à l'observatoire. Il complète Horizons et Perspective avec un éditorial de synthèse propre à chaque sélection et ses références visibles. Il ne livre pas le chantier Evidence 1.16 de la feuille de route.

## Lecture et compatibilité

Accès par la navigation latérale, le menu et la barre mobile (quatre destinations depuis la consultation simplifiée 1.15.2), ainsi que l'accueil. Filtres cumulatifs : territoire du sujet (Monde, Canada, Québec), média, objet de transformation et recherche. Le territoire d'un article décrit son sujet, pas le siège du média. Les articles québécois peuvent aussi porter le contexte Canada. L'éditorial garde le périmètre complet de l'édition quand les articles sont filtrés.

Catalogue public indépendant `signals/index.json`, éditions `orbit-signal-1`, schéma `docs/schemas/signal.schema.json`. Chargement à l'ouverture du site et bouton Actualiser Signal, avec `fetchJSON` sans cache. Les éditions sont archivées, la plus récente est sélectionnée ; si une actualisation échoue, le dernier ensemble chargé dans cette session est conservé et l'échec affiché. Un démarrage hors ligne sans données chargées affiche une indisponibilité ; il n'existe pas de copie Signal persistante hors ligne. Les archives ne sont pas fusionnées avec le registre scientifique.

Aucun changement aux éditions historiques, aux schémas existants, aux préférences ou aux clés localStorage. Les fiches de connaissances restent alimentées par leur synchronisation historique. Signal ne dépend pas de l'import local de ces fiches et ne modifie aucune validation. Les anciens liens et fonctions sont conservés.

## Protocole de veille

1. Consulter catalogue et archives avant recherche. Sélectionner des apports substantiels depuis l'édition précédente, sans quota obligatoire. Chercher activement les contradictions ; ne pas assimiler le volume médiatique à une tendance.
2. Explorer monde, Canada et Québec. Sources cibles indicatives : Reuters, AP, BBC, Financial Times, Le Monde, grands médias régionaux internationaux ; CBC/Radio-Canada, La Presse canadienne, Globe and Mail, CTV ; La Presse, Le Devoir, Les Affaires. Inclure Asie, Afrique et Amérique latine lorsque des articles pertinents sont vérifiables. Diversifier les lignes éditoriales et signaler les angles absents.
3. Couvrir technologie, économie, démographie, climat, société, géopolitique et politiques publiques ; organisation, travail, travailleur, RH, emploi. Les mêmes vocabulaires `drivers`, `objects`, `contexts` que Foundation sont repris sous forme de listes dans ce schéma indépendant.
4. Ouvrir l'original lorsque possible. Vérifier titre, auteur ou agence, date de première publication, éventuelle mise à jour, genre et lien canonique. Préciser exactement l'accès consulté : intégral, extrait public, relais institutionnel ou accès bloqué. Une signature inconnue doit être explicitement signalée. Ne pas contourner de paywall ; ne pas présenter un extrait comme une lecture intégrale. Écarter tout article dont même les métadonnées et l'apport minimal ne sont pas vérifiables. Les contenus partiels peuvent rester des pistes de veille clairement bornées, jamais des résultats d'étude validés.
5. Résumer brièvement en français, sans reproduire le texte intégral ni les images. Distinguer ce que rapporte le média, position exprimée pour une opinion, lecture ORBIT, vérifications et limites. Qualifier déclarations, hypothèses et résultats ; aucun score automatique ni chiffre inventé. Lien direct vers le média, abonnement éventuel indiqué dans l'aide.
6. Vérifier les publications primaires quand l'article porte sur une étude ou une statistique. Lier le dossier existant par `relatedIds`. Une reprise n'est pas une preuve indépendante. Même URL = même article ; même dépêche/annonce = même `storyKey` et une entrée de préférence, autres liens en vérification. Deux événements distincts d'une même entreprise ne sont pas des doublons.
7. Produire un éditorial en tête : synthèse prudente, tensions, implications comme interprétations, références aux seuls articles réellement sélectionnés, limites de couverture et prochaine vérification. Il est indépendant de Perspective, qui synthétise le corpus de connaissances.
8. Ajouter une édition datée et son entrée au catalogue, conserver toutes les archives. Identifiants stables. Tester schéma, références, sécurité des URL, chargement transactionnel, affichage mobile et absence de régression du corpus. Publier et vérifier les fichiers servis avant d'annoncer la mise en ligne.

Le moteur de demande de veille inclut désormais ce protocole. La veille récurrente ORBIT reçoit le même volet Signal ; une tâche planifiée ne garantit pas une publication GitHub sans capacités disponibles lors de son exécution et vérification effective du déploiement.

## Première sélection — 7 décembre 2026

Six articles, cinq médias : Reuters, Financial Times, CBC News, Le Devoir et La Presse. Trois articles Monde, un Canada seul, un Québec et Canada, un Québec seul. Six sujets distincts. Ces volumes décrivent cette sélection uniquement. Les accès originaux ont souvent échoué ; les champs `access`, `verification` et `verificationSources` rendent les relais visibles. Aucun gain causal, effet d'emploi attribué à l'IA ou résultat de pilote n'est revendiqué. La source statistique de CBC a été consultée ; la séquence de trois mois de pertes, présente dans son relais, a été exclue faute de concordance avec la lecture institutionnelle. L'article énergétique est retenu comme piste à approfondir à partir de la revue de presse de Polytechnique, sans conclusion d'efficacité.

Recherche non exhaustive : absence de média d'Asie, d'Afrique ou d'Amérique latine dans cette première édition, couverture insuffisante des syndicats et des RH publiques. Les prochaines éditions doivent rééquilibrer ces lacunes, sans obligation de remplir des cases avec des sources faibles.

## Validation

`node scripts/test-public-content-sync.cjs`

`node scripts/test-signal.cjs`

`python scripts/validate-signal.py`

Priorité utilisateur précisée le 7 décembre 2026 : l’IA est le sujet central. Le protocole [SCOPE.md](SCOPE.md) gouverne les prochaines sélections. Les autres moteurs requièrent un lien IA explicite et un apport substantiel ; ils ne forment pas une veille généraliste autonome. La révision `signal-2026-12-07-ia` retire l’article énergétique du fil courant en conservant son archive.
