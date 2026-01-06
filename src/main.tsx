import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import AppRouterProvider from './routes/AppRouterProvider.tsx'
import AppProvider from './components/AppProvider/index.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppProvider>
      <AppRouterProvider />
    </AppProvider>
  </StrictMode>,
)
