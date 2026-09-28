<!--
================================================================
INSTRUCTIONS POUR LES FUTURES IA — NE JAMAIS SUPPRIMER
Marqueur obligatoire : FLASHCARDS_PREPA_AI_INSTRUCTIONS_V1
================================================================
-->

# Instructions permanentes pour les futures IA

Ce fichier doit être lu intégralement avant toute modification du projet.

Il ne doit jamais être supprimé, renommé arbitrairement ou vidé. Le marqueur
`FLASHCARDS_PREPA_AI_INSTRUCTIONS_V1` doit toujours rester présent.

## Règles obligatoires

1. Lire entièrement `AGENTS.md` et `PROJECT_CONTEXT.md` avant toute modification.
2. Comprendre l’architecture existante et les dépendances entre les fichiers.
3. Ne pas supprimer une fonctionnalité existante sans raison documentée.
4. Ne pas réécrire une partie fonctionnelle uniquement pour changer son style
   ou sa technologie.
5. Conserver les commentaires existants lorsqu’ils restent utiles.
6. Documenter clairement toute nouvelle fonction importante.
7. Vérifier les appels, imports, types et dépendances avant de modifier une
   fonction partagée.
8. Préserver les règles de sécurité Supabase, notamment les politiques RLS.
9. Ne jamais placer de clé secrète dans le code envoyé au navigateur.
10. Ne jamais exposer :
    - une clé Supabase `service_role` ;
    - une clé d’API Gemini ou Groq ;
    - un secret SMTP ;
    - un jeton GitHub ;
    - une autre clé privée.
11. Ajouter ou adapter les tests correspondant aux fonctionnalités modifiées.
12. Exécuter les vérifications disponibles avant de considérer le travail terminé.
13. Vérifier que les fonctionnalités précédentes ne sont pas cassées.
14. Mettre à jour `PROJECT_CONTEXT.md` après chaque étape importante.
15. Mettre à jour la documentation lorsqu’une décision technique importante change.
16. Ne jamais laisser une IA prendre seule une décision irréversible sur les
    données des utilisateurs.
17. La détection des doublons peut avertir l’utilisateur, mais ne doit jamais
    supprimer automatiquement une carte.
18. Les données personnelles de révision d’un utilisateur ne doivent jamais être
    exposées à un autre étudiant.
19. Toute opération sensible doit être contrôlée côté base de données ou côté
    serveur, jamais uniquement dans l’interface.
20. Avant une migration destructive, prévoir une sauvegarde et une procédure de
    retour arrière.

## Architecture générale à préserver

Le projet utilise, sauf décision explicitement documentée :

- React ;
- TypeScript ;
- Vite ;
- React Router ;
- TanStack Query ;
- Supabase pour PostgreSQL, Auth, Realtime et les Edge Functions ;
- MathLive pour la saisie mathématique ;
- KaTeX pour le rendu ;
- TipTap pour le contenu structuré ;
- FSRS pour la répétition espacée ;
- Cloudflare Pages pour l’hébergement du frontend.

Le frontend doit être organisé par fonctionnalités dans `src/features/`.

Les opérations sensibles et les appels aux API nécessitant des clés secrètes
doivent être exécutés dans des Supabase Edge Functions ou dans un environnement
serveur équivalent documenté.

## Documentation des fonctions importantes

Toute fonction importante doit indiquer, lorsque cela n’est pas évident :

- son objectif ;
- ses paramètres ;
- sa valeur de retour ;
- les erreurs possibles ;
- ses effets de bord ;
- ses contraintes de sécurité ;
- les tables ou services externes utilisés.

## Procédure avant validation d’une modification

1. Relire les fichiers modifiés.
2. Vérifier TypeScript.
3. Exécuter le linter.
4. Exécuter les tests pertinents.
5. Tester manuellement le parcours concerné.
6. Vérifier l’affichage mobile si l’interface a changé.
7. Vérifier les permissions si des données ont changé.
8. Mettre à jour `PROJECT_CONTEXT.md`.
9. Résumer précisément les modifications effectuées.

<!--
================================================================
FIN DES INSTRUCTIONS PERMANENTES — NE JAMAIS SUPPRIMER
================================================================
-->
