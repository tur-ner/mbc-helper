import preact from '@preact/preset-vite'
import { defineConfig } from 'vite'

const repository = process.env.GITHUB_REPOSITORY?.split('/')[1]
const base =
  process.env.GITHUB_ACTIONS === 'true' && repository && !repository.endsWith('.github.io')
    ? `/${repository}/`
    : '/'

// https://vite.dev/config/
export default defineConfig({
  base,
  plugins: [preact()],
})
