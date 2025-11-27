"use client"

import { use, useState } from "react"
import { ArrowLeft, CreditCard, MapPin, Smartphone, AlertTriangle, CheckCircle, Shield } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { BehaviorChart } from "@/components/charts/behavior-chart"

export default function UserProfilePage({ params }: { params: Promise<{ id: string }> }) {
    // Unwrap params using React.use()
    const { id } = use(params)

    return (
        <div className="space-y-6">
            <div className="flex items-center gap-4">
                <Link href="/dashboard">
                    <Button variant="ghost" size="icon">
                        <ArrowLeft className="w-5 h-5" />
                    </Button>
                </Link>
                <h1 className="text-2xl font-bold text-slate-100">User Profile</h1>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* User Identity Card */}
                <div className="glass-card p-6 space-y-6">
                    <div className="flex flex-col items-center text-center">
                        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-3xl font-bold text-white mb-4">
                            JD
                        </div>
                        <h2 className="text-xl font-bold text-slate-100">John Doe</h2>
                        <p className="text-slate-400">ID: {id}</p>
                        <div className="mt-4 px-3 py-1 rounded-full bg-yellow-500/10 text-yellow-500 text-sm font-medium border border-yellow-500/20">
                            Medium Risk Level
                        </div>
                    </div>

                    <div className="space-y-4 pt-4 border-t border-slate-800">
                        <div className="flex items-center justify-between">
                            <span className="text-slate-400 text-sm">Email</span>
                            <span className="text-slate-200 text-sm font-medium">john.doe@example.com</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-slate-400 text-sm">Phone</span>
                            <span className="text-slate-200 text-sm font-medium">+1 (555) 123-4567</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-slate-400 text-sm">Location</span>
                            <span className="text-slate-200 text-sm font-medium">New York, USA</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-slate-400 text-sm">Member Since</span>
                            <span className="text-slate-200 text-sm font-medium">Jan 2023</span>
                        </div>
                    </div>
                </div>

                {/* Risk & Behavior */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="glass-card p-4 flex items-center gap-4">
                            <div className="p-3 rounded-lg bg-blue-500/10 text-blue-500">
                                <CreditCard className="w-6 h-6" />
                            </div>
                            <div>
                                <p className="text-slate-400 text-xs">Total Spend</p>
                                <p className="text-xl font-bold text-slate-100">$45,230</p>
                            </div>
                        </div>
                        <div className="glass-card p-4 flex items-center gap-4">
                            <div className="p-3 rounded-lg bg-purple-500/10 text-purple-500">
                                <Smartphone className="w-6 h-6" />
                            </div>
                            <div>
                                <p className="text-slate-400 text-xs">Devices Used</p>
                                <p className="text-xl font-bold text-slate-100">3</p>
                            </div>
                        </div>
                        <div className="glass-card p-4 flex items-center gap-4">
                            <div className="p-3 rounded-lg bg-red-500/10 text-red-500">
                                <AlertTriangle className="w-6 h-6" />
                            </div>
                            <div>
                                <p className="text-slate-400 text-xs">Risk Score</p>
                                <p className="text-xl font-bold text-slate-100">65/100</p>
                            </div>
                        </div>
                    </div>

                    <div className="glass-card p-6">
                        <h3 className="text-lg font-semibold text-slate-100 mb-4">Behavioral Risk Pattern</h3>
                        <BehaviorChart />
                    </div>
                </div>
            </div>

            {/* Recent Transactions */}
            <div className="glass-card p-6">
                <h3 className="text-lg font-semibold text-slate-100 mb-4">Recent Transactions</h3>
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead>
                            <tr className="border-b border-slate-800 text-slate-400">
                                <th className="pb-3 font-medium">Transaction ID</th>
                                <th className="pb-3 font-medium">Date</th>
                                <th className="pb-3 font-medium">Merchant</th>
                                <th className="pb-3 font-medium">Amount</th>
                                <th className="pb-3 font-medium">Status</th>
                                <th className="pb-3 font-medium">Risk</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800">
                            {[
                                { id: "TXN-9921", date: "Oct 24, 2023", merchant: "Amazon", amount: "$124.00", status: "Completed", risk: "Low" },
                                { id: "TXN-9922", date: "Oct 23, 2023", merchant: "Apple Store", amount: "$1,299.00", status: "Flagged", risk: "High" },
                                { id: "TXN-9923", date: "Oct 22, 2023", merchant: "Uber", amount: "$24.50", status: "Completed", risk: "Low" },
                                { id: "TXN-9924", date: "Oct 21, 2023", merchant: "Unknown Vendor", amount: "$5,000.00", status: "Blocked", risk: "Critical" },
                            ].map((txn, i) => (
                                <tr key={i} className="group hover:bg-slate-900/50 transition-colors">
                                    <td className="py-3 text-slate-300">{txn.id}</td>
                                    <td className="py-3 text-slate-400">{txn.date}</td>
                                    <td className="py-3 text-slate-300">{txn.merchant}</td>
                                    <td className="py-3 text-slate-200 font-medium">{txn.amount}</td>
                                    <td className="py-3">
                                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border ${txn.status === 'Completed' ? 'bg-green-500/10 text-green-500 border-green-500/20' :
                                                txn.status === 'Flagged' ? 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20' :
                                                    'bg-red-500/10 text-red-500 border-red-500/20'
                                            }`}>
                                            {txn.status}
                                        </span>
                                    </td>
                                    <td className="py-3">
                                        <span className={`text-xs font-bold ${txn.risk === 'Low' ? 'text-green-500' :
                                                txn.risk === 'High' ? 'text-yellow-500' :
                                                    'text-red-500'
                                            }`}>
                                            {txn.risk}
                                        </span>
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
