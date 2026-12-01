import movieData from '../../data/movies.json'
import type { Movie } from '../types'

export const movies = movieData as Movie[]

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
