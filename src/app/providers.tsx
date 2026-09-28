import { QueryClientProvider } from '@tanstack/react-query'
import type { PropsWithChildren } from 'react'
import { queryClient } from './queryClient'

/**
 * Regroupe les fournisseurs globaux de l'application.
 *
 * Les futurs fournisseurs, comme l'authentification ou les notifications,
 * seront ajoutés ici afin de conserver un point d'entrée simple.
 */
export function AppProviders({ children }: PropsWithChildren) {
  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  )
}
