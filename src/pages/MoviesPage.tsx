import { useMemo, useState } from 'preact/hooks'
import { SiteHeader } from '../components/SiteHeader'
import { assetUrl, slugify } from '../lib/util'
import type { Movie } from '../types'

type MoviesPageProps = {
  movies: Movie[]
  homeHref: string
  moviesHref: string
  actorsHref: string
  directorsHref: string
  personMovieCounts: { actors: Record<string, number>; directors: Record<string, number> }
  movieHref: (slug: string) => string
  onNavigate: (event: MouseEvent, path: string) => void
}

export function MoviesPage({ movies, homeHref, moviesHref, actorsHref, directorsHref, personMovieCounts, movieHref, onNavigate }: MoviesPageProps) {
  const [directorFilter, setDirectorFilter] = useState('')
  const [actorFilter, setActorFilter] = useState('')
  const [pickerFilter, setPickerFilter] = useState('')

  const directors = useMemo(
    () => [...new Set(movies.flatMap((movie) => movie.director))].sort((a, b) => a.localeCompare(b)),
    [movies],
  )
  const actors = useMemo(
    () => [...new Set(movies.flatMap((movie) => movie.top_actors))].sort((a, b) => a.localeCompare(b)),
    [movies],
  )
  const pickers = useMemo(
    () => [...new Set(movies.map((movie) => movie.picker))].sort((a, b) => a.localeCompare(b)),
    [movies],
  )
  const visibleMovies = movies.filter(
    (movie) =>
      (!directorFilter || movie.director.includes(directorFilter)) &&
      (!actorFilter || movie.top_actors.includes(actorFilter)) &&
      (!pickerFilter || movie.picker === pickerFilter),
  )

  const resetFilters = () => {
    setDirectorFilter('')
    setActorFilter('')
    setPickerFilter('')
  }

  return (
    <>
      <SiteHeader
        homeHref={homeHref}
        moviesHref={moviesHref}
        actorsHref={actorsHref}
        directorsHref={directorsHref}
        onNavigate={onNavigate}
      />
      <main class="catalog-page">
      <section class="filters" aria-label="Filter movies">
        <label>
          DIRECTOR
          <select value={directorFilter} onChange={(event) => setDirectorFilter(event.currentTarget.value)}>
            <option value="">ALL DIRECTORS</option>
            {directors.map((director) => {
              const count = personMovieCounts.directors[director] ?? 0
              return <option key={director} value={director}>{director} ({count} {count === 1 ? 'movie' : 'movies'})</option>
            })}
          </select>
        </label>
        <label>
          ACTOR / ACTRESS
          <select value={actorFilter} onChange={(event) => setActorFilter(event.currentTarget.value)}>
            <option value="">ALL ACTORS</option>
            {actors.map((actor) => {
              const count = personMovieCounts.actors[actor] ?? 0
              return <option key={actor} value={actor}>{actor} ({count} {count === 1 ? 'movie' : 'movies'})</option>
            })}
          </select>
        </label>
        <label>
          PICKER
          <select value={pickerFilter} onChange={(event) => setPickerFilter(event.currentTarget.value)}>
            <option value="">ALL PICKERS</option>
            {pickers.map((picker) => <option key={picker} value={picker}>{picker}</option>)}
          </select>
        </label>
        <button type="button" class="reset-button" onClick={resetFilters}>RESET FILTERS</button>
        <p class="result-count">{visibleMovies.length} / {movies.length} FILMS</p>
      </section>

      <section class="poster-grid" aria-label="Movie posters">
        {visibleMovies.map((movie) => {
          const path = movieHref(slugify(movie.title))
          return (
            <a class="poster-card" href={path} onClick={(event) => onNavigate(event, path)} key={movie.title}>
              <img src={assetUrl(movie.cover_image)} alt={`${movie.title} poster`} loading="lazy" />
              <span>{movie.title}</span>
              <small class="picker-credit">PICKED BY {movie.picker}</small>
            </a>
          )
        })}
        {visibleMovies.length === 0 && <p class="empty-state">NO MOVIES MATCH. TRY AGAIN.</p>}
      </section>

      </main>
    </>
  )
}
