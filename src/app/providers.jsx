// src/app/providers.jsx
'use client'
import { WagmiProvider, createConfig, webSocket } from 'wagmi'
import { anvil } from 'wagmi/chains'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

const queryClient = new QueryClient()

export const config = createConfig({
  chains: [anvil],
  transports: {
    [anvil.id]: webSocket(),
  },
})

export function Providers({ children }) {
  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        {children}
      </QueryClientProvider>
    </WagmiProvider>
  )
}