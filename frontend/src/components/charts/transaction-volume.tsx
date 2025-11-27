"use client"

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
    { time: '00:00', safe: 400, fraud: 24 },
    { time: '04:00', safe: 300, fraud: 13 },
    { time: '08:00', safe: 200, fraud: 58 },
    { time: '12:00', safe: 278, fraud: 39 },
    { time: '16:00', safe: 189, fraud: 48 },
    { time: '20:00', safe: 239, fraud: 38 },
    { time: '23:59', safe: 349, fraud: 43 },
];

export function TransactionVolumeChart() {
    return (
        <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                    <XAxis dataKey="time" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}`} />
                    <Tooltip
                        contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', color: '#f1f5f9' }}
                        itemStyle={{ color: '#f1f5f9' }}
                    />
                    <Line type="monotone" dataKey="safe" stroke="#3b82f6" strokeWidth={2} dot={false} activeDot={{ r: 4 }} name="Safe Transactions" />
                    <Line type="monotone" dataKey="fraud" stroke="#ef4444" strokeWidth={2} dot={false} activeDot={{ r: 4 }} name="Fraud Attempts" />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
}
