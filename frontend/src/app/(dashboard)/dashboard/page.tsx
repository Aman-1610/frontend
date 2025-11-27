"use client"

import { Activity, AlertTriangle, DollarSign, ShieldCheck } from "lucide-react"
import { TransactionVolumeChart } from "@/components/charts/transaction-volume"
import { RiskDistributionChart } from "@/components/charts/risk-distribution"
import { LiveTransactionStream } from "@/components/live-stream"

export default function DashboardPage() {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold text-slate-100">Fraud Monitoring Dashboard</h1>
                <div className="flex gap-2">
                    <span className="px-3 py-1 rounded-full bg-green-500/10 text-green-500 text-sm font-medium border border-green-500/20 flex items-center gap-2">
                        <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                        System Operational
                    </span>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { label: "Total Transactions", value: "24,592", change: "+12%", icon: Activity, color: "text-blue-500" },
                    { label: "Fraud Attempts Blocked", value: "1,204", change: "+5%", icon: ShieldCheck, color: "text-green-500" },
                    { label: "Suspicious Activities", value: "342", change: "-2%", icon: AlertTriangle, color: "text-yellow-500" },
                    { label: "Value Protected", value: "$4.2M", change: "+18%", icon: DollarSign, color: "text-purple-500" },
                ].map((stat, i) => (
                    <div key={i} className="glass-card p-6 flex items-start justify-between">
                        <div>
                            <p className="text-slate-400 text-sm font-medium">{stat.label}</p>
                            <h3 className="text-2xl font-bold text-slate-100 mt-2">{stat.value}</h3>
                            <p className="text-xs text-slate-500 mt-1">
                                <span className={stat.change.startsWith('+') ? "text-green-400" : "text-red-400"}>
                                    {stat.change}
                                </span> from last month
                            </p>
                        </div>
                        <div className={`p-3 rounded-lg bg-slate-800/50 ${stat.color}`}>
                            <stat.icon className="w-6 h-6" />
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Main Chart Area */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="glass-card p-6">
                        <h3 className="text-lg font-semibold text-slate-100 mb-4">Transaction Volume & Fraud</h3>
                        <TransactionVolumeChart />
                    </div>

                    <div className="glass-card p-6">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-lg font-semibold text-slate-100">Live Transaction Stream</h3>
                            <button className="text-sm text-primary hover:underline">View All</button>
                        </div>
                        <LiveTransactionStream />
                    </div>
                </div>

                {/* Right Sidebar Area */}
                <div className="space-y-6">
                    <div className="glass-card p-6">
                        <h3 className="text-lg font-semibold text-slate-100 mb-4">Risk Distribution</h3>
                        <RiskDistributionChart />
                    </div>

                    <div className="glass-card p-6">
                        <h3 className="text-lg font-semibold text-slate-100 mb-4">Recent Alerts</h3>
                        <div className="space-y-4">
                            {[
                                { title: "High Value Transfer", desc: "$50,000 transfer from new device", time: "10m ago", severity: "high" },
                                { title: "Multiple Login Failures", desc: "User ID: 8821 (5 attempts)", time: "25m ago", severity: "medium" },
                                { title: "IP Mismatch", desc: "Transaction from Nigeria (User in US)", time: "1h ago", severity: "high" },
                            ].map((alert, i) => (
                                <div key={i} className="flex gap-3 items-start p-3 rounded-lg bg-slate-900/30 border border-slate-800/50">
                                    <div className={`w-2 h-2 mt-2 rounded-full ${alert.severity === 'high' ? 'bg-red-500' : 'bg-yellow-500'}`} />
                                    <div>
                                        <h4 className="text-sm font-medium text-slate-200">{alert.title}</h4>
                                        <p className="text-xs text-slate-500">{alert.desc}</p>
                                        <p className="text-[10px] text-slate-600 mt-1">{alert.time}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
