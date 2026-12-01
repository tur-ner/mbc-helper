import { useEffect, useState } from 'preact/hooks'
import { SiteHeader } from './components/SiteHeader'
import { movies, slugify } from './lib/util'
import { HomePage } from './pages/HomePage'
import { MovieDetailPage } from './pages/MovieDetailPage'
import { MoviesPage } from './pages/MoviesPage'
import type { Movie } from './types'
import './app.css'

type Route =
  | { type: 'home' }
  | { type: 'movies' }
  | { type: 'movie'; slug: string }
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

  const movieRoute = pathname.match(/^\/movie\/([^/]+)$/)
  if (movieRoute) return { type: 'movie', slug: decodeURIComponent(movieRoute[1]) }

  return { type: 'not-found' }
}

export function App() {
  const [route, setRoute] = useState<Route>(routeFromLocation)
  const homeHref = pageUrl('')
  const moviesHref = pageUrl('movies')
  const movieHref = (slug: string) => pageUrl(`movie/${slug}`)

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
    <SiteHeader homeHref={homeHref} moviesHref={moviesHref} onNavigate={onNavigate} />
  )

  if (route.type === 'home') {
    return (
      <>
        <HomePage moviesHref={moviesHref} onNavigate={onNavigate} />
      </>
    )
  }

  if (route.type === 'movies') {
    return (
      <MoviesPage
        movies={movies}
        homeHref={homeHref}
        moviesHref={moviesHref}
        movieHref={movieHref}
        onNavigate={onNavigate}
      />
    )
  }

  if (route.type === 'movie') {
    const movie = movies.find((item: Movie) => slugify(item.title) === route.slug)
    if (movie) {
      return (
        <>
          {header}
          <MovieDetailPage movie={movie} />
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
