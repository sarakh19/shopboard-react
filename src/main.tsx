import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './app/App'
import './index.css'

const rootElement = document.getElementById('root')

// Fail with a clear message instead of using a non-null assertion (`!`).
if (rootElement === null) {
  throw new Error('Root element #root was not found in index.html')
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
