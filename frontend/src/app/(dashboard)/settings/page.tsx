"use client"

import { Bell, Database, Lock, Shield, UserCog, Save } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function SettingsPage() {
    return (
        <div className="space-y-6 max-w-4xl">
            <h1 className="text-2xl font-bold text-slate-100">System Settings</h1>

            <div className="space-y-6">
                {/* Role Management */}
                <div className="glass-card p-6">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="p-2 bg-blue-500/10 rounded-lg text-blue-500">
                            <UserCog className="w-5 h-5" />
                        </div>
                        <div>
                            <h3 className="text-lg font-semibold text-slate-100">Role & Access Control</h3>
                            <p className="text-sm text-slate-400">Manage permissions for admins and analysts</p>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div className="flex items-center justify-between p-4 rounded-lg bg-slate-900/50 border border-slate-800">
                            <div>
                                <p className="font-medium text-slate-200">Admin Access</p>
                                <p className="text-xs text-slate-500">Full system control, user management, and configuration</p>
                            </div>
                            <Button variant="outline" size="sm" className="border-slate-700">Manage</Button>
                        </div>
                        <div className="flex items-center justify-between p-4 rounded-lg bg-slate-900/50 border border-slate-800">
                            <div>
                                <p className="font-medium text-slate-200">Analyst Access</p>
                                <p className="text-xs text-slate-500">View dashboard, review cases, and export reports</p>
                            </div>
                            <Button variant="outline" size="sm" className="border-slate-700">Manage</Button>
                        </div>
                    </div>
                </div>

                {/* Data Retention */}
                <div className="glass-card p-6">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="p-2 bg-purple-500/10 rounded-lg text-purple-500">
                            <Database className="w-5 h-5" />
                        </div>
                        <div>
                            <h3 className="text-lg font-semibold text-slate-100">Data Retention</h3>
                            <p className="text-sm text-slate-400">Configure how long transaction logs are stored</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-300">Transaction Logs (Days)</label>
                            <Input type="number" defaultValue={90} className="bg-slate-900 border-slate-800" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-300">Audit Trails (Days)</label>
                            <Input type="number" defaultValue={365} className="bg-slate-900 border-slate-800" />
                        </div>
                    </div>
                </div>

                {/* Notifications */}
                <div className="glass-card p-6">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="p-2 bg-yellow-500/10 rounded-lg text-yellow-500">
                            <Bell className="w-5 h-5" />
                        </div>
                        <div>
                            <h3 className="text-lg font-semibold text-slate-100">Alert Preferences</h3>
                            <p className="text-sm text-slate-400">Configure when and how you receive alerts</p>
                        </div>
                    </div>

                    <div className="space-y-4">
                        {['High Risk Transactions (>90 Score)', 'New Device Logins', 'System Anomalies', 'Weekly Reports'].map((item, i) => (
                            <div key={i} className="flex items-center justify-between">
                                <span className="text-slate-300 text-sm">{item}</span>
                                <div className="h-6 w-11 bg-primary rounded-full relative cursor-pointer">
                                    <div className="absolute right-1 top-1 h-4 w-4 bg-white rounded-full shadow-sm" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="flex justify-end pt-4">
                    <Button className="bg-primary hover:bg-primary/90">
                        <Save className="w-4 h-4 mr-2" />
                        Save Changes
                    </Button>
                </div>
            </div>
        </div>
    )
}
