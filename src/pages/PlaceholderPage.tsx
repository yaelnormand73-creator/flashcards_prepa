import { NavLink } from 'react-router-dom'

type PlaceholderPageProps = {
  title: string
  description: string
}

/**
 * Page temporaire affichée tant qu'une fonctionnalité n'est pas implémentée.
 * Elle permet de tester la navigation sans simuler une fonctionnalité réelle.
 */
export function PlaceholderPage({
  title,
  description,
}: PlaceholderPageProps) {
  return (
    <main className="page-main simple-page">
      <section className="simple-panel" aria-labelledby="placeholder-title">
        <p className="eyebrow">Fonctionnalité à venir</p>
        <h1 id="placeholder-title">{title}</h1>
        <p className="simple-description">{description}</p>
        <NavLink className="button button-secondary" to="/">
          Revenir à l’accueil
        </NavLink>
      </section>
    </main>
  )
}
