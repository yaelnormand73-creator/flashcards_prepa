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
    <main>
      <section>
        <p>Bibliothèque collaborative de la classe</p>

        <h1>Apprendre, corriger et réviser ensemble</h1>

        <p>
          Une application commune pour centraliser les connaissances à retenir
          en prépa, avec des mathématiques correctement affichées.
        </p>
      </section>

      <section aria-label="Fonctionnalités prévues">
        {plannedFeatures.map((feature) => (
          <article key={feature.title}>
            <h2>{feature.title}</h2>
            <p>{feature.description}</p>
          </article>
        ))}
      </section>
    </main>
  )
}
