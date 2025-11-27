"use client"

import { useEffect, useState } from "react"
import { AlertTriangle, CheckCircle, ShieldAlert } from "lucide-react"
import { cn } from "@/components/ui/button"

type Transaction = {
    id: string
    user: string
    amount: number
    status: "safe" | "suspicious" | "fraud"
    score: number
    time: string
}

const initialTransactions: Transaction[] = [
    { id: "TXN-1001", user: "Alice Smith", amount: 150.00, status: "safe", score: 12, time: "Just now" },
    { id: "TXN-1002", user: "Bob Jones", amount: 2500.00, status: "suspicious", score: 65, time: "1 min ago" },
    { id: "TXN-1003", user: "Charlie Day", amount: 50.00, status: "safe", score: 5, time: "2 mins ago" },
    { id: "TXN-1004", user: "Unknown", amount: 12000.00, status: "fraud", score: 98, time: "5 mins ago" },
    { id: "TXN-1005", user: "Eve Polastri", amount: 300.00, status: "safe", score: 15, time: "8 mins ago" },
]

export function LiveTransactionStream() {
    const [transactions, setTransactions] = useState(initialTransactions)

    // Mock live updates
    useEffect(() => {
        const interval = setInterval(() => {
            const newTxn: Transaction = {
                id: `TXN-${Math.floor(Math.random() * 10000)}`,
                user: ["John Doe", "Jane Smith", "Alex Wong", "Sarah Connor"][Math.floor(Math.random() * 4)],
                amount: parseFloat((Math.random() * 1000).toFixed(2)),
                status: Math.random() > 0.8 ? (Math.random() > 0.5 ? "fraud" : "suspicious") : "safe",
                score: Math.floor(Math.random() * 100),
                time: "Just now"
            }
            setTransactions(prev => [newTxn, ...prev].slice(0, 10))
        }, 3000)

        return () => clearInterval(interval)
    }, [])

    return (
        <div className="space-y-4">
            {transactions.map((txn) => (
                <div key={txn.id} className="flex items-center justify-between p-4 rounded-lg bg-slate-900/50 border border-slate-800 hover:bg-slate-800/50 transition-colors">
                    <div className="flex items-center gap-4">
                        <div className={cn(
                            "w-10 h-10 rounded-full flex items-center justify-center",
                            txn.status === "safe" ? "bg-green-500/10 text-green-500" :
                                txn.status === "suspicious" ? "bg-yellow-500/10 text-yellow-500" :
                                    "bg-red-500/10 text-red-500"
                        )}>
                            {txn.status === "safe" ? <CheckCircle className="w-5 h-5" /> :
                                txn.status === "suspicious" ? <AlertTriangle className="w-5 h-5" /> :
                                    <ShieldAlert className="w-5 h-5" />}
                        </div>
                        <div>
                            <p className="font-medium text-slate-200">{txn.user}</p>
                            <p className="text-xs text-slate-500">{txn.id} • {txn.time}</p>
                        </div>
                    </div>
                    <div className="text-right">
                        <p className="font-bold text-slate-200">${txn.amount.toLocaleString()}</p>
                        <div className="flex items-center justify-end gap-2">
                            <span className="text-xs text-slate-500">Risk Score:</span>
                            <span className={cn(
                                "text-xs font-bold px-2 py-0.5 rounded-full",
                                txn.score > 80 ? "bg-red-500/20 text-red-400" :
                                    txn.score > 50 ? "bg-yellow-500/20 text-yellow-400" :
                                        "bg-green-500/20 text-green-400"
                            )}>
                                {txn.score}
                            </span>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    )
}
