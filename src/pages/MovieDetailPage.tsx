import { useState } from 'preact/hooks'
import { assetUrl } from '../lib/util'
import type { Movie } from '../types'

type PersonRole = 'director' | 'actor'
type MovieDetailPageProps = {
  movie: Movie
  personHref: (role: PersonRole, name: string) => string
  personPictureUrl: (role: PersonRole, name: string) => string | null
  personMovieCount: (role: PersonRole, name: string) => number
  onNavigate: (event: MouseEvent, path: string) => void
}

export function MovieDetailPage({ movie, personHref, personPictureUrl, personMovieCount, onNavigate }: MovieDetailPageProps) {
  const [showFullCast, setShowFullCast] = useState(false)
  const peopleLinks = (names: string[], role: PersonRole) => names.map((name, index) => {
    const path = personHref(role, name)
    const pictureUrl = personPictureUrl(role, name)
    const movieCount = personMovieCount(role, name)
    return (
      <span class="movie-person" key={name}>
        {index > 0 ? ', ' : ''}
        {pictureUrl && <img src={pictureUrl} alt="" loading="lazy" />}
        <a class="person-link" href={path} onClick={(event) => onNavigate(event, path)}>{name}</a>
        <small class="person-inline-count">({movieCount})</small>
      </span>
    )
  })

  return (
    <main class="detail-page">
      <h1>{movie.title}</h1>

      <div class="detail-images">
        <img class="detail-hero" src={assetUrl(movie.hero_image)} alt={`${movie.title} hero image`} />
        <img class="detail-cover" src={assetUrl(movie.cover_image)} alt={`${movie.title} poster`} />
      </div>

      <dl class="movie-facts">
        <div>
          <dt>DIRECTOR</dt>
          <dd>{peopleLinks(movie.director, 'director')}</dd>
        </div>
        <div>
          <dt>PICKER</dt>
          <dd>{movie.picker}</dd>
        </div>
        <div>
          <dt>RELEASE DATE</dt>
          <dd>{movie.release_date}</dd>
        </div>
        <div>
          <dt>CAST</dt>
          <dd>
            {peopleLinks(showFullCast ? movie.actors : movie.actors.slice(0, 5), 'actor')}
            {movie.actors.length > 5 && (
              <button
                type="button"
                class="cast-toggle"
                aria-expanded={showFullCast}
                onClick={() => setShowFullCast(!showFullCast)}
              >
                {showFullCast ? 'SHOW LESS' : `SHOW ALL ${movie.actors.length} CAST MEMBERS`}
              </button>
            )}
          </dd>
        </div>
        <div>
          <dt>LANGUAGE</dt>
          <dd>{movie.language.join(', ') || 'Not listed'}</dd>
        </div>
        <div>
          <dt>LENGTH</dt>
          <dd>{movie.length_minutes ? `${movie.length_minutes} minutes` : 'Not listed'}</dd>
        </div>
        <div>
          <dt>COMPOSER</dt>
          <dd>{movie.composer?.join(', ') || 'Not listed'}</dd>
        </div>
        <div>
          <dt>LETTERBOXD AVERAGE</dt>
          <dd>{movie.letterboxd_average_rating?.toFixed(2) ?? 'Not listed'} / 5</dd>
        </div>
      </dl>

      <nav class="movie-links" aria-label="Movie links">
        <a href={movie.link} target="_blank" rel="noreferrer">LETTERBOXD PAGE ↗</a>
        <a href={movie.soundtrack_song_youtube_search} target="_blank" rel="noreferrer">
          SEARCH SOUNDTRACK ON YOUTUBE ↗
        </a>
      </nav>
    </main>
  )
}
