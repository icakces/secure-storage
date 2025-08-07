// src/app/page.js
'use client'
import { useReadContract } from 'wagmi';
import { ConnectButton } from "@/components/ConnectButton.jsx";
import { StorageDisplay } from "@/components/StorageDisplay.jsx";
import { StorageSetter } from "@/components/StorageSetter.jsx";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"

// JANGAN LUPA UPDATE INI DENGAN HASIL DEPLOYMENT BARU
const contractAddress = '0x5FbDB2315678afecb367f032d93F642f64180aa3'; 
const contractAbi = [ {
        "type": "constructor",
        "inputs": [],
        "stateMutability": "nonpayable"
    }, {
        "type": "function",
        "name": "getNumber",
        "inputs": [],
        "outputs": [{
            "name": "",
            "type": "uint256",
            "internalType": "uint256"
        }],
        "stateMutability": "view"
    }, {
        "type": "function",
        "name": "setNumber",
        "inputs": [{
            "name": "_newNumber",
            "type": "uint256",
            "internalType": "uint256"
        }],
        "outputs": [],
        "stateMutability": "nonpayable"
    } ];

export default function Home() {
  const { data: number, isLoading, refetch } = useReadContract({
    address: contractAddress,
    abi: contractAbi,
    functionName: 'getNumber',
  });

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 md:p-8">
      <Card className="w-full max-w-lg bg-slate-900/50 backdrop-blur-lg border border-slate-700/50 shadow-2xl shadow-cyan-500/10">
        <CardHeader className="text-center pt-8">
          <CardTitle className="text-3xl md:text-4xl font-bold text-slate-100">
            Secure Storage
          </CardTitle>
          <CardDescription className="text-slate-400 mt-2">
            Web3 Dapp on the Anvil Network
          </CardDescription>
        </CardHeader>
        <CardContent className="p-8">
          <div className="flex flex-col items-center justify-center space-y-6">
            <ConnectButton />
            <Separator className="bg-slate-700/50" />
            <div className="text-center w-full space-y-6">
              <StorageDisplay number={number} isLoading={isLoading} />
              <StorageSetter 
                contractAddress={contractAddress} 
                contractAbi={contractAbi} 
                onUpdateSuccess={refetch} 
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}