// src/components/StorageDisplay.jsx
'use client'
import { useState, useEffect } from 'react'

export function StorageDisplay({ number, isLoading }) {
  const [isMounted, setIsMounted] = useState(false)
  useEffect(() => { setIsMounted(true) }, [])

  if (!isMounted) return <div className="h-[100px]"></div>

  return (
    <div>
      <p className="text-slate-300">The stored number is:</p>
      <div className="text-6xl font-bold my-2 min-h-[72px]">
        {isLoading ? '...' : number?.toString()}
      </div>
    </div>
  )
}