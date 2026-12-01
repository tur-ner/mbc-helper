import { assetUrl, slugify } from '../lib/util'
import type { Movie } from '../types'

type PersonPageProps = {
  name: string
  profilePictureUrl: string | null
  movieCount: number
  movies: Movie[]
  movieHref: (slug: string) => string
  onNavigate: (event: MouseEvent, path: string) => void
}

export function PersonPage({ name, profilePictureUrl, movieCount, movies, movieHref, onNavigate }: PersonPageProps) {
  return (
    <main class="person-page">
      <div class="person-heading">
        {profilePictureUrl && <img src={profilePictureUrl} alt="" />}
        <div>
          <h1>{name}</h1>
          <p class="person-detail-count">{movieCount} {movieCount === 1 ? 'movie' : 'movies'} in this list</p>
        </div>
      </div>
      <section class="person-movies" aria-label={`${name}'s movies`}>
        {movies.map((movie) => {
          const path = movieHref(slugify(movie.title))
          return (
            <a href={path} onClick={(event) => onNavigate(event, path)} key={movie.title}>
              <img src={assetUrl(movie.cover_image)} alt={movie.title} loading="lazy" />
            </a>
          )
        })}
      </section>
    </main>
  )
}
