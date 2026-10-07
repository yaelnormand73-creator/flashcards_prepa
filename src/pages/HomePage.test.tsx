import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { HomePage } from './HomePage'

describe('HomePage', () => {
  it('affiche le titre principal et les liens principaux', () => {
    render(
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>,
    )

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Apprendre, corriger et réviser ensemble',
      }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: 'Consulter les cartes' }),
    ).toHaveAttribute('href', '/cartes')
    expect(
      screen.getByRole('link', { name: 'Se connecter' }),
    ).toHaveAttribute('href', '/connexion')
  })
})