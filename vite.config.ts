import preact from '@preact/preset-vite'
import { cp, copyFile, mkdir, readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'

const repository = process.env.GITHUB_REPOSITORY?.split('/')[1]
const base =
  process.env.GITHUB_ACTIONS === 'true' && repository && !repository.endsWith('.github.io')
    ? `/${repository}/`
    : '/'

function slugify(title: string) {
  return title
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

const prepareStaticRoutes = {
  name: 'prepare-static-routes',
  apply: 'build' as const,
  async closeBundle() {
    const dist = resolve('dist')
    const index = resolve(dist, 'index.html')
    const movies = JSON.parse(await readFile(resolve('data/movies.json'), 'utf8')) as Array<{ title: string }>
    const directors = JSON.parse(await readFile(resolve('data/directors.json'), 'utf8')) as Array<{ name: string }>
    const actors = JSON.parse(await readFile(resolve('data/actors.json'), 'utf8')) as Array<{ name: string }>

    await cp(resolve('imgs'), resolve(dist, 'imgs'), { recursive: true })

    const routeDirectories = [
      resolve(dist, 'movies'),
      resolve(dist, 'actors'),
      resolve(dist, 'directors'),
      ...movies.map((movie) => resolve(dist, 'movie', slugify(movie.title))),
      ...directors.map((person) => resolve(dist, 'director', slugify(person.name))),
      ...actors.map((person) => resolve(dist, 'actor', slugify(person.name))),
    ]
    await Promise.all(routeDirectories.map(async (directory) => {
      await mkdir(directory, { recursive: true })
      await copyFile(index, resolve(directory, 'index.html'))
    }))
    await copyFile(index, resolve(dist, '404.html'))
  },
}

// https://vite.dev/config/
export default defineConfig({
  base,
  plugins: [preact(), prepareStaticRoutes],
})
