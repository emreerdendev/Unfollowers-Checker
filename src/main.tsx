import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import '@fontsource-variable/inter'
import App from './App.tsx'
import { ThemeProvider } from './components/ThemeProvider.tsx'
import { languageReady } from './i18n'
import './index.css'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: 1, refetchOnWindowFocus: false },
  },
})

// Mount once the starting language (UI strings, page copy, guides) has
// loaded; until then — or if it can't load — the prerendered HTML, already in
// the right language, stays on screen.
languageReady.then(
  () =>
    createRoot(document.getElementById('root')!).render(
      <StrictMode>
        <QueryClientProvider client={queryClient}>
          <ThemeProvider>
            <App />
          </ThemeProvider>
        </QueryClientProvider>
      </StrictMode>,
    ),
  (error) => console.error(error),
)
