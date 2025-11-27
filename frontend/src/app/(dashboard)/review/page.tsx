"use client"

import { useState } from "react"
import { Check, X, MessageSquare, FileText, Download, Filter } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

type Case = {
    id: string
    user: string
    amount: string
    reason: string
    score: number
    status: "pending" | "reviewed"
    timestamp: string
}

const initialCases: Case[] = [
    { id: "CASE-2024-001", user: "Michael Scott", amount: "$12,500.00", reason: "Large Transfer Anomaly", score: 92, status: "pending", timestamp: "2023-10-25 14:30" },
    { id: "CASE-2024-002", user: "Dwight Schrute", amount: "$450.00", reason: "Location Mismatch (Russia)", score: 88, status: "pending", timestamp: "2023-10-25 12:15" },
    { id: "CASE-2024-003", user: "Jim Halpert", amount: "$2,100.00", reason: "Velocity Check Failed", score: 75, status: "pending", timestamp: "2023-10-24 09:45" },
    { id: "CASE-2024-004", user: "Pam Beesly", amount: "$89.99", reason: "New Device Login", score: 65, status: "reviewed", timestamp: "2023-10-23 16:20" },
]

export default function ReviewPage() {
    const [cases, setCases] = useState(initialCases)

    const handleAction = (id: string, action: 'approve' | 'reject') => {
        setCases(cases.map(c => c.id === id ? { ...c, status: 'reviewed' } : c))
        // In a real app, this would make an API call
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold text-slate-100">Fraud Cases Review</h1>
                <div className="flex gap-2">
                    <Button variant="outline" className="border-slate-700 text-slate-300 hover:bg-slate-800">
                        <Download className="w-4 h-4 mr-2" />
                        Export Logs
                    </Button>
                </div>
            </div>

            <div className="glass-card overflow-hidden">
                <div className="p-4 border-b border-slate-800 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                        <Button variant="ghost" size="sm" className="text-slate-400 hover:text-white">All</Button>
                        <Button variant="ghost" size="sm" className="text-slate-400 hover:text-white">Pending</Button>
                        <Button variant="ghost" size="sm" className="text-slate-400 hover:text-white">Reviewed</Button>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="relative">
                            <Filter className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-500" />
                            <Input placeholder="Filter cases..." className="pl-9 w-64 bg-slate-900 border-slate-800 h-9" />
                        </div>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-slate-900/50 text-slate-400">
                            <tr>
                                <th className="px-6 py-3 font-medium">Case ID</th>
                                <th className="px-6 py-3 font-medium">User</th>
                                <th className="px-6 py-3 font-medium">Amount</th>
                                <th className="px-6 py-3 font-medium">Flag Reason</th>
                                <th className="px-6 py-3 font-medium">Risk Score</th>
                                <th className="px-6 py-3 font-medium text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800">
                            {cases.map((c) => (
                                <tr key={c.id} className="group hover:bg-slate-900/50 transition-colors">
                                    <td className="px-6 py-4 text-slate-300 font-mono text-xs">{c.id}</td>
                                    <td className="px-6 py-4">
                                        <div className="font-medium text-slate-200">{c.user}</div>
                                        <div className="text-xs text-slate-500">{c.timestamp}</div>
                                    </td>
                                    <td className="px-6 py-4 text-slate-200 font-medium">{c.amount}</td>
                                    <td className="px-6 py-4">
                                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-800 text-slate-300 border border-slate-700">
                                            {c.reason}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2">
                                            <div className="w-full bg-slate-800 rounded-full h-1.5 w-16">
                                                <div
                                                    className={`h-1.5 rounded-full ${c.score > 80 ? 'bg-red-500' : 'bg-yellow-500'}`}
                                                    style={{ width: `${c.score}%` }}
                                                />
                                            </div>
                                            <span className={`text-xs font-bold ${c.score > 80 ? 'text-red-500' : 'text-yellow-500'}`}>
                                                {c.score}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        {c.status === 'pending' ? (
                                            <div className="flex items-center justify-end gap-2">
                                                <Button
                                                    size="sm"
                                                    className="bg-green-500/10 text-green-500 hover:bg-green-500/20 border border-green-500/20 h-8"
                                                    onClick={() => handleAction(c.id, 'approve')}
                                                >
                                                    <Check className="w-4 h-4 mr-1" /> Safe
                                                </Button>
                                                <Button
                                                    size="sm"
                                                    className="bg-red-500/10 text-red-500 hover:bg-red-500/20 border border-red-500/20 h-8"
                                                    onClick={() => handleAction(c.id, 'reject')}
                                                >
                                                    <X className="w-4 h-4 mr-1" /> Fraud
                                                </Button>
                                                <Button size="icon" variant="ghost" className="h-8 w-8 text-slate-400 hover:text-white">
                                                    <MessageSquare className="w-4 h-4" />
                                                </Button>
                                            </div>
                                        ) : (
                                            <span className="text-xs text-slate-500 italic">Reviewed</span>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}
