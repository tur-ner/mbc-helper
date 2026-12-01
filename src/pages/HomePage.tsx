type HomePageProps = {
  moviesHref: string
  actorsHref: string
  directorsHref: string
  onNavigate: (event: MouseEvent, path: string) => void
}

export function HomePage({ moviesHref, actorsHref, directorsHref, onNavigate }: HomePageProps) {
  return (
    <main class="home-page">
      <h1>Movie 📕 Club</h1>
      <p>
        <b>Info</b>
        <br/>
        Location: Turner's Apartment
        <br/>
        Date: Dec 12th, 2026 @ 4:00pm - 8:00pm
      </p>
      <nav class="home-actions" aria-label="Browse the movie club">
        <a class="home-movies-link" href={moviesHref} onClick={(event) => onNavigate(event, moviesHref)}>View Movies</a>
        <a class="home-movies-link" href={actorsHref} onClick={(event) => onNavigate(event, actorsHref)}>Actors</a>
        <a class="home-movies-link" href={directorsHref} onClick={(event) => onNavigate(event, directorsHref)}>Directors</a>
      </nav>
    </main>
  )
}
