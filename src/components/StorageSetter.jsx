// src/components/StorageSetter.jsx
'use client'
import { useState, useEffect } from 'react'
import { useWriteContract, useWaitForTransactionReceipt } from 'wagmi'
import toast from 'react-hot-toast';
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function StorageSetter({ contractAddress, contractAbi, onUpdateSuccess }) {
  const [numberInput, setNumberInput] = useState('');
  const { data: hash, writeContract, isPending, error: writeError } = useWriteContract();

  const { isLoading: isConfirming, isSuccess: isConfirmed, error: receiptError } = 
    useWaitForTransactionReceipt({ hash });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!numberInput) return;
    writeContract({
      address: contractAddress,
      abi: contractAbi,
      functionName: 'setNumber',
      args: [BigInt(numberInput)],
    });
  };

  useEffect(() => {
    if (isConfirmed) {
      setNumberInput('');
      onUpdateSuccess();
      toast.success('Number updated successfully!');
    }
    if (writeError || receiptError) {
      toast.error(writeError?.shortMessage || receiptError?.shortMessage || 'Transaction failed!');
    }
  }, [isConfirmed, onUpdateSuccess, writeError, receiptError]);

  return (
    <form onSubmit={handleSubmit} className="mt-6 w-full">
      <div className="flex w-full max-w-sm items-center space-x-2 mx-auto">
        <Input
          id="number-input"
          type="number"
          value={numberInput}
          onChange={(e) => setNumberInput(e.target.value)}
          placeholder="New number"
        />
        <Button type="submit" disabled={isPending || isConfirming}>
          {isConfirming ? 'Waiting...' : isPending ? 'Check Wallet' : 'Set'}
        </Button>
      </div>
    </form>
  );
}