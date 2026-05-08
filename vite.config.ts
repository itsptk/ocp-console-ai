import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/** Always `/` or `/segment/.../` — drives asset URLs and import.meta.env.BASE_URL */
function resolveBase(): string {
  const raw = process.env.VITE_BASE?.trim()
  if (raw !== undefined && raw !== '') {
    if (raw === '/' || raw === '.') return '/'
    let b = raw.startsWith('/') ? raw : `/${raw}`
    if (!b.endsWith('/')) b += '/'
    return b
  }
  // Opt-in path-style Pages (e.g. gitlab.io/user/repo/) without CI_PAGES_URL
  if (
    process.env.GITLAB_CI === 'true' &&
    process.env.CI_PAGES_SUBPATH === '1' &&
    process.env.CI_PROJECT_NAME
  ) {
    return `/${process.env.CI_PROJECT_NAME}/`
  }
  return '/'
}

// https://vite.dev/config/
export default defineConfig({
  base: resolveBase(),
  plugins: [react()],
})
