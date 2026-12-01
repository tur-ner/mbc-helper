import { assetUrl } from '../lib/util'
import type { Movie } from '../types'

export function MovieDetailPage({ movie }: { movie: Movie }) {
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
          <dd>{movie.director.join(', ')}</dd>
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
          <dd>{movie.top_actors.join(', ')}</dd>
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
