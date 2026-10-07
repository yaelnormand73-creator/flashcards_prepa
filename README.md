# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```

You can also install [eslint-plugin-react-x](https://npmx.dev/package/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://npmx.dev/package/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
      # Flashcards Prépa

      Flashcards Prépa a pour objectif de proposer à une classe de prépa intégrée
      une bibliothèque collaborative de flashcards. Le projet prévoit progressivement
      des contenus mathématiques lisibles, la recherche, la détection de doublons et
      la révision espacée. Ces fonctionnalités métier ne sont pas encore réalisées.

      ## État actuel

      L’application React + TypeScript + Vite est initialisée. Le routage initial,
      l’interface responsive et une première configuration PWA sont en place. Le
      manifeste et le service worker sont générés ; le service worker a été constaté
      actif dans Opera lors d’un test local.

      Aucune base Supabase, authentification, dépôt GitHub distant, solution
      d’hébergement, IA ou configuration SMTP n’est encore configurée.

      ## Lancer et vérifier le projet

      Le projet local se trouve ici :

      ```text
      D:\Yaël\Polytech\ProjectFlashacard
      ```

      Depuis ce dossier, les commandes utiles sont :

      | Commande | Rôle |
      | --- | --- |
      | `npm install` | Installer les dépendances du projet. |
      | `npm run dev` | Lancer l’application en développement. |
      | `npm run build` | Vérifier TypeScript et générer le build de production. |
      | `npm run preview` | Servir localement le build de production pour le tester ; cette commande ne déploie pas l’application. |
      | `npm run lint` | Vérifier le code avec ESLint. |
      | `npm run check:instructions` | Vérifier la présence des instructions permanentes du projet. |

      ## Structure actuelle

      - `src/app` : configuration de l’application et routage ;
      - `src/pages` : pages associées aux routes ;
      - `src/components` : composants réutilisables ;
      - `src/features` : emplacement prévu pour les fonctionnalités ;
      - `src/lib` : utilitaires et services techniques ;
      - `public` : ressources publiques, dont celles de la PWA ;
      - `scripts` : scripts du projet ;
      - `AGENTS.md` : consignes permanentes pour contribuer au projet ;
      - `PROJECT_CONTEXT.md` : contexte, architecture prévue et décisions techniques.

      ## Reprendre le projet

      1. Lire d’abord `AGENTS.md`, puis `PROJECT_CONTEXT.md`.
      2. Vérifier l’état du dépôt avec `git status` et exécuter les vérifications
         disponibles.
      3. Continuer à partir de l’état décrit dans `PROJECT_CONTEXT.md`, sans
         recommencer les étapes déjà terminées.

      ## Points connus avant déploiement

      - Les icônes PWA PNG 192×192, 512×512 et Apple Touch PNG restent à produire
        et à tester.
      - Supabase, le dépôt GitHub distant, Cloudflare, SMTP et les services IA ne
        sont pas encore configurés.
      - Les textes de l’interface pourront être améliorés plus tard.
