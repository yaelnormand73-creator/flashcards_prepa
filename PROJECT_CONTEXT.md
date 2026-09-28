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

- Étape 1 — Initialisation du projet et interface de base.
- Partie actuelle — Préparation de l’architecture et de la documentation.

Terminé :

- Node.js et npm vérifiés ;
- Git vérifié et initialisé ;
- projet React, TypeScript et Vite créé ;
- premier commit Git créé ;
- React Router, TanStack Query et Zod installés ;
- build de production vérifié ;
- configuration PWA initiale réalisée avec `vite-plugin-pwa` ;
- instructions permanentes ajoutées dans `AGENTS.md`.

Non commencé :

- architecture des dossiers applicatifs ;
- routeur de l’application ;
- interface responsive ;
- tests automatisés ;
- Supabase ;
- fonctionnalités métier.

Configuration PWA initiale : le manifeste et le service worker sont générés
pour la production, avec mise en cache des ressources statiques et repli SPA
vers `/index.html`. La génération PWA reste désactivée en développement ;
tester la version complète avec `npm run build`, puis `npm run preview`.
L’installation complète reste à valider sur de vrais appareils Android et
iPhone. Avant le déploiement final, créer les icônes PNG 192x192 et 512x512,
ainsi qu’une icône Apple Touch PNG : la compatibilité iOS avec le SVG peut
varier.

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

## 9. Problèmes connus

Aucun problème fonctionnel connu à ce stade.

Sous Windows, Git peut afficher des avertissements de conversion `LF` vers
`CRLF`. Ces avertissements ne sont pas bloquants.

## 10. Prochaine action

- valider la PWA de production avec `npm run build`, puis `npm run preview` ;
- vérifier l’installation sur de vrais appareils Android et iPhone ;
- générer les icônes PNG 192x192, 512x512 et Apple Touch avant le déploiement ;
- poursuivre l’architecture applicative.

## 11. Reprise dans une nouvelle conversation

Avant de poursuivre :

1. lire `AGENTS.md` ;
2. lire entièrement ce fichier ;
3. vérifier l’étape indiquée dans « État actuel » ;
4. consulter les derniers commits Git ;
5. exécuter les vérifications existantes ;
6. ne pas recommencer le projet depuis zéro ;
7. poursuivre depuis « Prochaine action ».
