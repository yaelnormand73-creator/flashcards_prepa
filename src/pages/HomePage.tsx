import { NavLink } from 'react-router-dom'

const plannedFeatures = [
  {
    title: 'Bibliothèque collaborative',
    description:
      'Créez et corrigez ensemble les définitions, théorèmes, méthodes et démonstrations.',
  },
  {
    title: 'Mathématiques lisibles',
    description:
      'Saisissez les formules avec un éditeur visuel et affichez-les avec un rendu professionnel.',
  },
  {
    title: 'Révision personnelle',
    description:
      'Révisez les cartes communes selon votre propre calendrier de répétition espacée.',
  },
]

export function HomePage() {
  return (
    <main className="page-main home-page">
      <section className="intro-panel" aria-labelledby="home-title">
        <div className="intro-copy">
          <p className="eyebrow">Bibliothèque collaborative de la classe</p>

          <h1 id="home-title">Apprendre, corriger et réviser ensemble</h1>

          <p className="intro-description">
            Une application commune pour centraliser les connaissances à retenir
            en prépa, avec des mathématiques correctement affichées.
          </p>

          <div className="intro-actions">
            <NavLink className="button button-primary" to="/cartes">
              Consulter les cartes
            </NavLink>
            <NavLink className="button button-secondary" to="/connexion">
              Se connecter
            </NavLink>
          </div>
        </div>

        <aside
          className="subject-board"
          aria-label="Contenus de la bibliothèque"
        >
          <p className="subject-board-title">Au programme</p>
          <div className="subject-row">
            <span className="subject-index">01</span>
            <span>Définitions</span>
          </div>
          <div className="subject-row">
            <span className="subject-index">02</span>
            <span>Théorèmes</span>
          </div>
          <div className="subject-row">
            <span className="subject-index">03</span>
            <span>Méthodes</span>
          </div>
        </aside>
      </section>

      <section className="features-section" aria-labelledby="features-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Pour apprendre ensemble</p>
            <h2 id="features-title">Un espace pour la classe</h2>
          </div>
        </div>

        <div className="feature-grid">
          {plannedFeatures.map((feature, index) => (
            <article className="feature-card" key={feature.title}>
              <span className="feature-index" aria-hidden="true">
                0{index + 1}
              </span>
              <h2>{feature.title}</h2>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </section>

      <aside className="build-note" aria-label="État du projet">
        <span className="build-indicator" aria-hidden="true" />
        <p>
          <strong>Projet en construction.</strong> Les fonctionnalités seront
          ajoutées progressivement.
        </p>
      </aside>
    </main>
  )
}
