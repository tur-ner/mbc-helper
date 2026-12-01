import { useEffect, useState } from 'preact/hooks'
import { SiteHeader } from './components/SiteHeader'
import { actors, directors, movies, personMovieCounts, slugify } from './lib/util'
import { HomePage } from './pages/HomePage'
import { MovieDetailPage } from './pages/MovieDetailPage'
import { MoviesPage } from './pages/MoviesPage'
import { PersonPage } from './pages/PersonPage'
import { PeopleIndexPage } from './pages/PeopleIndexPage'
import type { Movie } from './types'
import './app.css'

type Route =
  | { type: 'home' }
  | { type: 'movies' }
  | { type: 'actors' }
  | { type: 'directors' }
  | { type: 'movie'; slug: string }
  | { type: 'person'; role: 'director' | 'actor'; slug: string }
  | { type: 'not-found' }

const basePath = import.meta.env.BASE_URL.replace(/\/$/, '')

function pageUrl(path: string) {
  return `${basePath}/${path}`
}

function routeFromLocation(): Route {
  let pathname = window.location.pathname
  if (basePath && (pathname === basePath || pathname.startsWith(`${basePath}/`))) {
    pathname = pathname.slice(basePath.length) || '/'
  }
  pathname = pathname.replace(/\/+$/, '') || '/'

  if (pathname === '/') return { type: 'home' }
  if (pathname === '/movies') return { type: 'movies' }
  if (pathname === '/actors') return { type: 'actors' }
  if (pathname === '/directors') return { type: 'directors' }

  const movieRoute = pathname.match(/^\/movie\/([^/]+)$/)
  if (movieRoute) return { type: 'movie', slug: decodeURIComponent(movieRoute[1]) }

  const personRoute = pathname.match(/^\/(director|actor)\/([^/]+)$/)
  if (personRoute) {
    return { type: 'person', role: personRoute[1] as 'director' | 'actor', slug: decodeURIComponent(personRoute[2]) }
  }

  return { type: 'not-found' }
}

export function App() {
  const [route, setRoute] = useState<Route>(routeFromLocation)
  const homeHref = pageUrl('')
  const moviesHref = pageUrl('movies')
  const actorsHref = pageUrl('actors')
  const directorsHref = pageUrl('directors')
  const movieHref = (slug: string) => pageUrl(`movie/${slug}`)
  const personHref = (role: 'director' | 'actor', name: string) => pageUrl(`${role}/${slugify(name)}`)
  const personPictureUrl = (role: 'director' | 'actor', name: string) =>
    (role === 'director' ? directors : actors).find((person) => person.name === name)?.profile_picture_url ?? null
  const personMovieCount = (role: 'director' | 'actor', name: string) =>
    personMovieCounts[role === 'director' ? 'directors' : 'actors'][name] ?? 0

  useEffect(() => {
    const onPopState = () => setRoute(routeFromLocation())
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const onNavigate = (event: MouseEvent, path: string) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    window.history.pushState(null, '', path)
    setRoute(routeFromLocation())
    window.scrollTo({ top: 0, behavior: 'auto' })
  }

  const header = (
    <SiteHeader
      homeHref={homeHref}
      moviesHref={moviesHref}
      actorsHref={actorsHref}
      directorsHref={directorsHref}
      onNavigate={onNavigate}
    />
  )

  if (route.type === 'home') {
    return (
      <>
        <HomePage
          moviesHref={moviesHref}
          actorsHref={actorsHref}
          directorsHref={directorsHref}
          onNavigate={onNavigate}
        />
      </>
    )
  }

  if (route.type === 'movies') {
    return (
      <MoviesPage
        movies={movies}
        homeHref={homeHref}
        moviesHref={moviesHref}
        actorsHref={actorsHref}
        directorsHref={directorsHref}
        personMovieCounts={personMovieCounts}
        movieHref={movieHref}
        onNavigate={onNavigate}
      />
    )
  }

  if (route.type === 'actors' || route.type === 'directors') {
    const isActorIndex = route.type === 'actors'
    return (
      <>
        {header}
        <PeopleIndexPage
          title={isActorIndex ? 'Actors & Actresses' : 'Directors'}
          role={isActorIndex ? 'actor' : 'director'}
          people={isActorIndex ? actors : directors}
          movieCounts={isActorIndex ? personMovieCounts.actors : personMovieCounts.directors}
          personHref={personHref}
          onNavigate={onNavigate}
        />
      </>
    )
  }

  if (route.type === 'movie') {
    const movie = movies.find((item: Movie) => slugify(item.title) === route.slug)
    if (movie) {
      return (
        <>
          {header}
          <MovieDetailPage
            movie={movie}
            personHref={personHref}
            personPictureUrl={personPictureUrl}
            personMovieCount={personMovieCount}
            onNavigate={onNavigate}
          />
        </>
      )
    }
  }

  if (route.type === 'person') {
    const people = route.role === 'director' ? directors : actors
    const person = people.find((item) => slugify(item.name) === route.slug)
    if (person) {
      const personMovies = movies.filter((movie) =>
        route.role === 'director'
          ? movie.director.includes(person.name)
          : movie.top_actors.includes(person.name),
      )
      return (
        <>
          {header}
          <PersonPage
            name={person.name}
            profilePictureUrl={person.profile_picture_url}
            movieCount={personMovies.length}
            movies={personMovies}
            movieHref={movieHref}
            onNavigate={onNavigate}
          />
        </>
      )
    }
  }

  return (
    <>
      {header}
      <main class="not-found">
        <p>PAGE NOT FOUND.</p>
        <a href={moviesHref} onClick={(event) => onNavigate(event, moviesHref)}>BACK TO MOVIES</a>
      </main>
    </>
  )
}
