import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { NotFoundPage } from './NotFoundPage'

describe('NotFoundPage', () => {
  it('affiche le message et le lien de retour à l’accueil', () => {
    render(
      <MemoryRouter>
        <NotFoundPage />
      </MemoryRouter>,
    )

    expect(
      screen.getByRole('heading', { name: 'Page introuvable' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: 'Revenir à l’accueil' }),
    ).toHaveAttribute('href', '/')
  })
})