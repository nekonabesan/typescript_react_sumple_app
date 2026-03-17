import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import Hello from './components/Hello.tsx'
import { Parent } from './components/Parent.tsx'
import ContextSample from './components/ContextSample.tsx'
import ContainerSample from './components/ContainerSample.tsx'
import { UseMemoSample } from './components/UseMemoSample.tsx'
import { Clock } from './components/Clock.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Clock />
  </StrictMode>,
)
