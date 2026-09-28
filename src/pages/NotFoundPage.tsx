import { NavLink } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <main className="page-main simple-page">
      <section className="simple-panel not-found-panel">
        <p className="error-code">404</p>
        <h1>Page introuvable</h1>
        <p className="simple-description">
          L’adresse demandée n’existe pas ou la page a été déplacée.
        </p>
        <NavLink className="button button-primary" to="/">
          Revenir à l’accueil
        </NavLink>
      </section>
    </main>
  )
}
