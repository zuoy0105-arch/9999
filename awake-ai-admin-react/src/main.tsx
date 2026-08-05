import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import { Router } from './router'
import '@arco-themes/react-awake-ai/css/arco.css'
import { QueryClient, QueryClientProvider } from 'react-query'
import { Provider as JotaiProvider } from 'jotai'

const queryClient = new QueryClient()

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <JotaiProvider>
        <Router />
      </JotaiProvider>
    </QueryClientProvider>
  </React.StrictMode>,
)
