import { useState } from 'preact/hooks'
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
  const [imageFailed, setImageFailed] = useState(false)
  const commonsFileUrl = profilePictureUrl?.startsWith('https://commons.wikimedia.org/wiki/Special:FilePath/')
    ? profilePictureUrl.replace('/wiki/Special:FilePath/', '/wiki/File:').split('?')[0]
    : null

  return (
    <main class="person-page">
      <div class="person-heading">
        {profilePictureUrl && !imageFailed
          ? <img src={profilePictureUrl} alt={`Portrait of ${name}`} onError={() => setImageFailed(true)} />
          : <div class="person-photo-placeholder" role="img" aria-label={`No photo available for ${name}`}>NO PHOTO</div>}
        <div>
          <h1>{name}</h1>
          <p class="person-detail-count">{movieCount} {movieCount === 1 ? 'movie' : 'movies'} in this list</p>
          {commonsFileUrl && !imageFailed && (
            <a class="person-photo-credit" href={commonsFileUrl} target="_blank" rel="noreferrer">PHOTO: WIKIMEDIA COMMONS ↗</a>
          )}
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
