import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/index.css'
import App from './App.tsx'
import { Container } from './styles/styled.ts'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Container>
      <App />
    </Container>
  </StrictMode>,
)
