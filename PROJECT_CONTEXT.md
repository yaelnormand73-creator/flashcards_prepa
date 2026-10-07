<!--
================================================================
INSTRUCTIONS POUR LES FUTURES IA — NE JAMAIS SUPPRIMER
Marqueur obligatoire : FLASHCARDS_PREPA_AI_INSTRUCTIONS_V1
Lire également AGENTS.md avant toute modification.
================================================================
-->

# PROJECT_CONTEXT

## 1. Objectif du projet

Construire une application web collaborative et installable destinée à une
classe d’environ 40 à 100 étudiants en prépa intégrée ou école d’ingénieur.

L’application permet de créer, rechercher, corriger et réviser une bibliothèque
commune de flashcards comprenant notamment :

- définitions ;
- théorèmes ;
- propriétés ;
- formules ;
- démonstrations ;
- méthodes ;
- exemples.

Les contenus mathématiques devront être saisis avec un éditeur visuel et
affichés avec un rendu professionnel.

## 2. Principes non négociables

- Utiliser une vraie base de données en ligne.
- Synchroniser les changements collaboratifs.
- Appliquer les autorisations côté base de données ou serveur.
- Ne jamais envoyer les clés secrètes au navigateur.
- Ne jamais supprimer automatiquement une carte sur décision de l’IA.
- Garder la progression de révision privée et propre à chaque utilisateur.
- Maintenir une architecture simple et documentée.
- Ne pas réécrire ou supprimer arbitrairement une fonctionnalité existante.
- Lire `AGENTS.md` avant toute modification.
- Mettre à jour ce fichier après chaque étape importante.

## 3. Architecture retenue

### Frontend

- React
- TypeScript
- Vite
- React Router
- TanStack Query
- Zod
- PWA avec `vite-plugin-pwa`
- Hébergement prévu sur Cloudflare Pages

### Backend prévu

- Supabase PostgreSQL
- Supabase Auth
- Supabase Realtime
- Supabase Edge Functions
- Row Level Security
- `pgvector`
- `pg_trgm`
- recherche plein texte PostgreSQL

### Contenu mathématique prévu

- TipTap pour le document structuré
- MathLive pour l’édition visuelle
- KaTeX pour le rendu

### Détection des doublons prévue

1. normalisation ;
2. hash du contenu normalisé ;
3. recherche plein texte ;
4. similarité trigramme ;
5. embeddings ;
6. recherche `pgvector` ;
7. analyse LLM facultative des meilleurs résultats ;
8. décision finale laissée à l’utilisateur.

### Révision espacée prévue

- algorithme FSRS ;
- progression personnelle par utilisateur et par carte ;
- historique de révision séparé ;
- isolation des données par RLS.

## 4. Hébergement prévu

- frontend : Cloudflare Pages ;
- base et authentification : Supabase ;
- fonctions serveur : Supabase Edge Functions ;
- appels IA : depuis les Edge Functions uniquement ;
- code source : GitHub.

## 5. État actuel

Étape en cours :

- Étape 1 — Fondations presque terminées : initialisation, routage, interface
	responsive et PWA initiale.
- Le projet React + TypeScript + Vite est initialisé.
- React Router, TanStack Query et Zod sont installés.

Terminé :

- Node.js et npm vérifiés ;
- Git vérifié et initialisé ;
- projet React, TypeScript et Vite créé ;
- premier commit Git créé ;
- React Router, TanStack Query et Zod installés ;
- routage initial, interface responsive et PWA initiale réalisés ;
- vérifications locales réussies : `npm run build`, `npm run lint` et
	`npm run check:instructions` ;
- navigation et page 404 vérifiées visuellement avec `npm run preview` ;
- manifeste et service worker générés ; le service worker a été constaté actif
	dans Opera lors du test local ;
- icônes PNG PWA générées depuis `public/pwa-icon.svg` et désormais déclarées
	dans le manifeste ; le favicon ICO et l’icône Apple Touch PNG sont également
	générés et référencés dans `index.html` ;
- tests unitaires de base configurés avec Vitest et React Testing Library pour
	les pages d’accueil et 404 ;
- workflow GitHub Actions local préparé dans `.github/workflows/ci.yml` ;
- dépôt GitHub privé distant configuré et relié au dépôt local via `origin`,
	qui pointe vers le dépôt GitHub du projet ;
- branche locale `main` configurée pour suivre `origin/main` ;
- premier push effectué avec succès ;
- première exécution du workflow GitHub Actions réussie ;
- projet Supabase `flashcards-prepa` créé sur l’offre Free, en région West EU
	(Ireland) ;
- CLI Supabase installée comme dépendance de développement (`supabase`) ; la
	commande `supabase init` a créé la configuration locale `supabase/config.toml`.
	Le répertoire `supabase/.temp` est ignoré par Git via `supabase/.gitignore` ;
- brouillon de migration `supabase/migrations/20261007185724_initial_class_structure.sql`
	préparé pour les profils, classes et appartenances ; il n’a pas été appliqué
	ni validé sur une base ;
- brouillon de migration `supabase/migrations/20261007192507_profile_self_access.sql`
	préparé pour la lecture, la création et le changement du pseudonyme de son
	propre profil par un utilisateur connecté ; il n’a pas été appliqué ni testé
	sur une base ;
- brouillon pgTAP `supabase/tests/profiles_self_access.test.sql` préparé pour
	les droits de profil propre de deux utilisateurs et d’un visiteur ; il n’a
	pas été exécuté ;
- Docker n’est pas installé ; la pile Supabase locale n’a pas été démarrée,
	aucune migration n’a été lancée et le projet local n’a pas été lié au projet
	distant ;
- instructions permanentes ajoutées dans `AGENTS.md`.

La CI frontend exécute `npm ci`, `npm run test`, `npm run build`, `npm run lint`
et `npm run check:instructions` sur les push et pull requests. Elle reste
distincte du workflow de tests SQL préparé dans
`.github/workflows/db-tests.yml`, qui démarrera une base temporaire sur le
runner GitHub Actions pour tester les migrations et pgTAP. Ce workflow n’a pas
encore été exécuté. Aucune migration n’a été appliquée au projet Supabase
distant. Aucune configuration de l’application avec Supabase n’a encore été
réalisée.
Aucun déploiement, Cloudflare, SMTP ou service IA n’est encore configuré.

À terminer avant la fin de l’étape 1 :

- poursuivre l’amélioration de la qualité ;
- développer progressivement des tests plus complets : la couverture actuelle
	reste minimale ;
- tester l’installation sur de vrais appareils Android et iPhone avant tout
	déploiement.

Configuration PWA initiale : le manifeste et le service worker sont générés
pour la production, avec mise en cache des ressources statiques et repli SPA
vers `/index.html`. La génération PWA reste désactivée en développement.
Les icônes PNG 192x192, 512x512 et maskable 512x512 sont déclarées dans le
manifeste ; l’icône Apple Touch PNG 180x180 et le favicon ICO sont référencés
dans `index.html`. Les SVG d’origine sont conservés. La validation finale de
l’installation reste à faire sur un vrai appareil Android et un vrai iPhone.

## 6. Variables d’environnement prévues

Variables publiques du frontend :

```text
VITE_SUPABASE_URL
VITE_SUPABASE_PUBLISHABLE_KEY
VITE_APP_URL
```

Secrets des Edge Functions :

```text
GEMINI_API_KEY
GROQ_API_KEY
```

`GROQ_API_KEY` restera facultative si aucun modèle Groq n’est utilisé.

Ne jamais placer de secrets dans un fichier commité.

## 7. Structure générale prévue

```text
src/
├── app/          Configuration globale et routeur
├── components/   Composants réutilisables
├── features/     Fonctionnalités métier
├── hooks/        Hooks partagés
├── lib/          Clients et fonctions techniques
├── pages/        Pages liées aux routes
├── styles/       Styles globaux
├── test/         Configuration des tests
└── types/        Types partagés
```

## 8. Décisions techniques importantes

### Décision 001 — Vite plutôt que Next.js

Le backend, l’authentification et les fonctions serveur seront fournis par
Supabase. Un serveur Next.js supplémentaire n’est pas nécessaire pour le
périmètre actuel.

### Décision 002 — Supabase plutôt que Firebase

Les relations entre classes, membres, matières, chapitres, cartes, historiques
et révisions conviennent naturellement à PostgreSQL. Supabase fournit aussi
RLS, Realtime, `pgvector` et les Edge Functions.

### Décision 003 — Pas d’édition collaborative caractère par caractère

Une synchronisation CRDT serait disproportionnée. Les cartes seront
synchronisées après création ou modification avec un numéro de version pour
détecter les conflits.

### Décision 004 — Pas de publication hors ligne dans le MVP

La résolution des conflits et la détection des doublons hors ligne
augmenteraient fortement la complexité. La PWA pourra néanmoins fournir une
interface hors ligne contrôlée et mettre en cache ses ressources statiques.
La configuration initiale avec `vite-plugin-pwa` précache les ressources
statiques de production et ne configure pas de cache pour les requêtes API ou
Supabase.

### Décision 005 — Conserver le CSS classique existant

Pour l’instant, conserver le CSS classique déjà en place au lieu d’installer
Tailwind ou shadcn/ui. L’interface actuelle est fonctionnelle, responsive et
légère ; ne pas ajouter de dépendance ni migrer une interface fonctionnelle
sans besoin concret. Cette décision pourra être réévaluée plus tard si un
besoin réel apparaît.

### Décision 006 — Profils, classes et appartenances

La première partie du schéma utilise `profiles`, `classes` et `class_members`.
Un profil est identifié par l’identifiant de `auth.users`, sans recopier son
adresse e-mail, et prévoit un pseudonyme choisi par l’étudiant. Après connexion,
chaque étudiant crée son propre profil, sans trigger d’inscription. Les
appartenances sont plusieurs-à-plusieurs et uniques par couple classe-utilisateur,
même si une seule classe est prévue au lancement. Le rôle est porté par
l’appartenance et peut être étudiant, modérateur ou administrateur ; aucun
administrateur n’est attribué automatiquement.

### Décision 007 — Accès initial au schéma

RLS est activé sur les trois tables et les privilèges clients par défaut sont
révoqués. La migration initiale de structure ne crée pas de politique RLS,
fonction privilégiée, trigger d’inscription, invitation, classe initiale ni
compte administrateur. Elle reste un brouillon non appliqué.

La seconde migration prépare uniquement les droits SQL et les politiques RLS
permettant à `authenticated` de lire son propre profil, de le créer avec son
propre identifiant `auth.users` et un pseudonyme, et de modifier uniquement ce
pseudonyme. Elle n’accorde aucun accès à `anon`, aucun `DELETE`, ni droit client
de mise à jour sur `id` ou `created_at`. Elle ne permet pas de lire les profils
d’autres membres et ne définit aucun accès à `classes` ou `class_members`.
Cette migration est également un brouillon non appliqué.

Le brouillon `supabase/tests/profiles_self_access.test.sql` vérifie les droits
SQL par colonne et les politiques RLS pour deux utilisateurs fictifs et `anon`.
Il prévoit des assertions positives et négatives exécutées sous les rôles
`authenticated` et `anon`, avec des données isolées dans une transaction annulée
à la fin. Ce fichier n’a pas été exécuté ; la CI ne valide toujours pas le SQL
ni les tests pgTAP.

Avant son application, restent à concevoir le parcours d’adhésion, les politiques
RLS pour les classes et appartenances et les tests de base. Le premier
administrateur sera désigné manuellement par une opération contrôlée côté
serveur, jamais automatiquement ni depuis le navigateur. Les migrations n’ont
pas été appliquées et aucun SQL n’a été exécuté ou testé sur une base locale ou
distante.

### Décision 008 — Visibilité des classes et invitations

Il n’y aura pas de catalogue public : une classe sera visible uniquement par ses
membres. Le code d’invitation sera vérifié côté serveur. Ces décisions ne sont
pas encore implémentées dans les politiques RLS ni dans un parcours d’invitation.

### Décision 009 — Visibilité des membres

Un membre pourra voir le pseudonyme et le rôle des autres membres de sa classe,
sans voir leurs appartenances à d’autres classes. Cette visibilité reste à
implémenter dans les règles d’accès.

### Décision 010 — Pseudonymes et attribution

Les pseudonymes en double sont autorisés et chaque utilisateur pourra changer le
sien. L’identifiant du compte reste la référence fiable pour attribuer les
cartes ; le pseudonyme n’est pas un identifiant d’auteur. Ces comportements
restent à implémenter et à tester.

## 9. Problèmes connus

Aucun problème fonctionnel connu à ce stade.

Sous Windows, Git peut afficher des avertissements de conversion `LF` vers
`CRLF`. Ces avertissements ne sont pas bloquants.

## 10. Prochaine action

- préparer progressivement le schéma de données et les migrations SQL, puis
	revoir le brouillon de la première migration, concevoir les accès et les tests,
	puis faire valider l’ensemble avant toute modification de la base Supabase ;
- tester l’installation PWA sur un vrai appareil Android et un vrai iPhone ;
- poursuivre l’étape de fondations avant tout déploiement.

## 11. Reprise dans une nouvelle conversation

Avant de poursuivre :

1. lire `AGENTS.md` ;
2. lire entièrement ce fichier ;
3. vérifier l’étape indiquée dans « État actuel » ;
4. consulter les derniers commits Git ;
5. exécuter les vérifications existantes ;
6. ne pas recommencer le projet depuis zéro ;
7. poursuivre depuis « Prochaine action ».
