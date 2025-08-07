// src/app/client-wrapper.jsx
'use client'
import { Toaster } from 'react-hot-toast';
import { ThemeProvider } from "@/components/theme-provider";
import AnimatedBackground from "@/components/AnimatedBackground";
import { Providers } from './providers';

export function ClientWrapper({ children }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem
      disableTransitionOnChange
    >
      <AnimatedBackground />
      <Providers>
        {children}
        <Toaster position="bottom-center" />
      </Providers>
    </ThemeProvider>
  )
}