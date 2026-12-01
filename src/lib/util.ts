import actorData from '../../data/actors.json'
import directorData from '../../data/directors.json'
import movieData from '../../data/movies.json'
import personMovieCountData from '../../data/person_movie_counts.json'
import type { Movie, Person } from '../types'

export const actors = actorData as Person[]
export const directors = directorData as Person[]
export const movies = movieData as Movie[]
export const personMovieCounts = personMovieCountData as {
  actors: Record<string, number>
  directors: Record<string, number>
}

export function slugify(title: string) {
  return title
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

export function assetUrl(path: string) {
  return `${import.meta.env.BASE_URL}${path.replace(/^\.\.\//, '')}`
}
