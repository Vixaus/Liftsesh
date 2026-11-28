'use client'

// React Query
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useState } from 'react'
// Mui
import { ThemeProvider } from '@mui/material/styles'
import { muiTheme } from '@/src/lib/muiTheme'

export default function Providers({ children }: { children: React.ReactNode }) {

  const [queryClient] = useState(() => new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 5 * 60 * 1000,
        gcTime: 10 * 60 * 1000,
        retry: 2,
        refetchOnWindowFocus: false,
        refetchOnReconnect: true,
      },
    },
  }))

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider theme={muiTheme}>
        {children}
      </ThemeProvider>
    </QueryClientProvider>
  )
}
