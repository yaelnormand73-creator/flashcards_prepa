/**
 * ================================================================
 * INSTRUCTIONS POUR LES FUTURES IA — NE JAMAIS SUPPRIMER
 * Marqueur obligatoire : FLASHCARDS_PREPA_AI_INSTRUCTIONS_V1
 * ================================================================
 *
 * Avant toute modification :
 * 1. Lire AGENTS.md et PROJECT_CONTEXT.md.
 * 2. Comprendre l'architecture existante.
 * 3. Ne pas supprimer arbitrairement une fonctionnalité.
 * 4. Documenter et tester les changements importants.
 * ================================================================
 */

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import { AppProviders } from './app/providers'
import './index.css'

const rootElement = document.getElementById('root')

if (!rootElement) {
  throw new Error("L'élément racine #root est introuvable.")
}

createRoot(rootElement).render(
  <StrictMode>
    <AppProviders>
      <App />
    </AppProviders>
  </StrictMode>,
)
