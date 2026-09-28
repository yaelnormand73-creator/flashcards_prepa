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
    <main>
      <section>
        <p>Fonctionnalité à venir</p>
        <h1>{title}</h1>
        <p>{description}</p>
      </section>
    </main>
  )
}
