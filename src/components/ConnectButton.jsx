// src/components/ConnectButton.jsx
'use client'
import { useState, useEffect } from 'react'
import { useAccount, useConnect, useDisconnect } from 'wagmi'
import { injected } from 'wagmi/connectors'
import { Button } from "@/components/ui/button"

export function ConnectButton() {
  const [isMounted, setIsMounted] = useState(false)
  const { address, isConnected } = useAccount()
  const { connect } = useConnect()
  const { disconnect } = useDisconnect()

  useEffect(() => { setIsMounted(true) }, [])
  if (!isMounted) return null

  if (isConnected) {
    return (
      <div className="flex flex-col items-center gap-2">
        <p className="text-sm font-mono">{`${address.slice(0, 6)}...${address.slice(-4)}`}</p>
        <Button onClick={() => disconnect()} variant="destructive" size="sm">
          Disconnect
        </Button>
      </div>
    )
  }
  return (
    <Button onClick={() => connect({ connector: injected() })}>
      Connect Wallet
    </Button>
  )
}