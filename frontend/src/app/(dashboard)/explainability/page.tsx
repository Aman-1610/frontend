"use client"

import { BrainCircuit, Info, HelpCircle } from "lucide-react"
import { FeatureImportanceChart } from "@/components/charts/feature-importance"

export default function ExplainabilityPage() {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-purple-500/10 rounded-lg text-purple-500">
                        <BrainCircuit className="w-6 h-6" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold text-slate-100">Model Explainability (XAI)</h1>
                        <p className="text-slate-400 text-sm">Understand why the AI flagged specific transactions</p>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                    <div className="glass-card p-6">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-lg font-semibold text-slate-100">SHAP Feature Importance</h3>
                            <div className="flex items-center gap-2 text-xs text-slate-500">
                                <div className="flex items-center gap-1">
                                    <div className="w-3 h-3 bg-red-500 rounded-sm" /> Increases Risk
                                </div>
                                <div className="flex items-center gap-1">
                                    <div className="w-3 h-3 bg-green-500 rounded-sm" /> Decreases Risk
                                </div>
                            </div>
                        </div>
                        <FeatureImportanceChart />
                        <div className="mt-4 p-4 bg-slate-900/50 rounded-lg border border-slate-800">
                            <div className="flex gap-2 items-start">
                                <Info className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                                <p className="text-sm text-slate-300">
                                    The model flagged this transaction primarily due to the <strong>high transaction amount</strong> combined with an <strong>unusual location distance</strong> from the user's home base. However, the <strong>trusted device</strong> signal lowered the overall risk score slightly.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="space-y-6">
                    <div className="glass-card p-6">
                        <h3 className="text-lg font-semibold text-slate-100 mb-4">Prediction Details</h3>
                        <div className="space-y-4">
                            <div className="flex justify-between items-center py-2 border-b border-slate-800">
                                <span className="text-slate-400 text-sm">Transaction ID</span>
                                <span className="text-slate-200 font-mono text-sm">TXN-8821-X</span>
                            </div>
                            <div className="flex justify-between items-center py-2 border-b border-slate-800">
                                <span className="text-slate-400 text-sm">Model Confidence</span>
                                <span className="text-slate-200 font-bold">94.2%</span>
                            </div>
                            <div className="flex justify-between items-center py-2 border-b border-slate-800">
                                <span className="text-slate-400 text-sm">Model Version</span>
                                <span className="text-slate-200 text-sm">v2.4.1 (XGBoost)</span>
                            </div>
                            <div className="flex justify-between items-center py-2 border-b border-slate-800">
                                <span className="text-slate-400 text-sm">Inference Time</span>
                                <span className="text-slate-200 text-sm">45ms</span>
                            </div>
                        </div>
                    </div>

                    <div className="glass-card p-6 bg-gradient-to-br from-slate-900 to-slate-900 border-l-4 border-l-purple-500">
                        <h3 className="text-lg font-semibold text-slate-100 mb-2 flex items-center gap-2">
                            <HelpCircle className="w-5 h-5 text-purple-500" />
                            What is SHAP?
                        </h3>
                        <p className="text-sm text-slate-400 leading-relaxed">
                            SHAP (SHapley Additive exPlanations) values break down a prediction to show the impact of each feature. It helps in understanding "why" the model made a specific decision, ensuring transparency and trust.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}
