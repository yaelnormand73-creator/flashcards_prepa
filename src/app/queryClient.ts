import { QueryClient } from '@tanstack/react-query'

/**
 * Client de cache partagé par toute l'application.
 *
 * Les données récupérées resteront fraîches pendant 30 secondes.
 * Les mutations ne seront pas relancées automatiquement afin d'éviter
 * qu'une création ou une modification soit exécutée deux fois.
 */
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      staleTime: 30_000,
      refetchOnWindowFocus: false,
    },
    mutations: {
      retry: 0,
    },
  },
})
