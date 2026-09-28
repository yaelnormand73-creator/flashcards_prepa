import { createBrowserRouter } from 'react-router-dom'
import { App } from '../App'
import { HomePage } from '../pages/HomePage'
import { NotFoundPage } from '../pages/NotFoundPage'
import { PlaceholderPage } from '../pages/PlaceholderPage'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <HomePage /> },
      {
        path: 'connexion',
        element: (
          <PlaceholderPage
            title="Connexion"
            description="Connectez-vous pour retrouver votre espace de révision personnel."
          />
        ),
      },
      {
        path: 'matieres',
        element: (
          <PlaceholderPage
            title="Matières"
            description="Retrouvez les matières et les chapitres de la bibliothèque de la classe."
          />
        ),
      },
      {
        path: 'cartes',
        element: (
          <PlaceholderPage
            title="Cartes"
            description="Consultez et organisez les flashcards partagées par la classe."
          />
        ),
      },
      {
        path: 'revisions',
        element: (
          <PlaceholderPage
            title="Révisions"
            description="Retrouvez les cartes à réviser selon votre progression personnelle."
          />
        ),
      },
      {
        path: 'statistiques',
        element: (
          <PlaceholderPage
            title="Statistiques"
            description="Suivez votre activité et votre progression dans les révisions."
          />
        ),
      },
      {
        path: 'profil',
        element: (
          <PlaceholderPage
            title="Profil"
            description="Gérez votre profil et vos préférences de révision."
          />
        ),
      },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])