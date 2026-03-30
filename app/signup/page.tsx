"use client";

import { Search, Plus, Filter, Globe, Activity, MoreHorizontal, Settings2 } from "lucide-react";

const markets = [
    { id: "M-1092", title: "Will Ghana win the AFCON 2025?", category: "Sports", volume: "₵ 450.2K", liquidity: "₵ 85.0K", status: "Active", closes: "Feb 10, 2026" },
    { id: "M-1093", title: "Next Central Bank Rate cut?", category: "Finance", volume: "₵ 320.5K", liquidity: "₵ 110.2K", status: "Active", closes: "Mar 01, 2026" },
    { id: "M-1088", title: "Election: Party A retains majority?", category: "Politics", volume: "₵ 890.1K", liquidity: "₵ 340.0K", status: "Active", closes: "Dec 07, 2026" },
    { id: "M-1045", title: "Grammy Best African Act Winner", category: "Entertainment", volume: "₵ 120.4K", liquidity: "₵ 45.5K", status: "Resolving", closes: "Ended" },
    { id: "M-1022", title: "Will it rain in Accra Tomorrow?", category: "Weather", volume: "₵ 12.4K", liquidity: "₵ 5.0K", status: "Resolved", closes: "Ended" },
];

export default function MarketManagement() {
    return (
        <div className="p-8 max-w-7xl mx-auto space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
                        Market Management
                    </h1>
                    <p className="text-zinc-500 dark:text-zinc-400 mt-1">
                        Create, oversee, and resolve prediction markets across all categories.
                    </p>
                </div>
                <div className="flex items-center gap-3">
                    <button className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 px-4 py-2 rounded-xl font-medium transition-colors flex items-center gap-2 shadow-sm">
                        <Settings2 className="w-4 h-4" />
                        Categories
                    </button>
                    <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-xl font-medium transition-colors shadow-sm shadow-indigo-500/20 flex items-center gap-2">
                        <Plus className="w-4 h-4" />
                        Create Market
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <MetricCard title="Active Markets" value="142" icon={<Activity className="text-blue-500 w-5 h-5" />} />
                <MetricCard title="Markets Pending Resolution" value="18" icon={<Globe className="text-amber-500 w-5 h-5" />} />
                <MetricCard title="Total Volume Generated" value="₵ 12.5M" icon={<div className="text-emerald-500 font-bold">₵</div>} />
            </div>

            <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-sm overflow-hidden flex flex-col">
                <div className="p-5 border-b border-zinc-200 dark:border-zinc-800 flex flex-col sm:flex-row gap-4 justify-between items-center bg-zinc-50/50 dark:bg-zinc-900/50">
                    <div className="relative w-full sm:max-w-md">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
                        <input
                            type="text"
                            placeholder="Search markets by title, ID, or category..."
                            className="w-full pl-9 pr-4 py-2 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-shadow text-zinc-900 dark:text-zinc-100 placeholder-zinc-400"
                        />
                    </div>
                    <div className="flex items-center gap-3">
                        <button className="flex items-center gap-2 justify-center px-4 py-2 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors">
                            <Filter className="h-4 w-4" />
                            Filters
                        </button>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm whitespace-nowrap">
                        <thead className="bg-zinc-50 dark:bg-zinc-900/50 text-zinc-500 dark:text-zinc-400 font-medium border-b border-zinc-200 dark:border-zinc-800">
                            <tr>
                                <th className="px-6 py-4">Market Details</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4">Volume</th>
                                <th className="px-6 py-4">Liquidity</th>
                                <th className="px-6 py-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                            {markets.map((market) => (
                                <tr key={market.id} className="hover:bg-zinc-50/50 dark:hover:bg-zinc-800/50 transition-colors">
                                    <td className="px-6 py-4">
                                        <div>
                                            <div className="font-medium text-zinc-900 dark:text-zinc-100 max-w-sm truncate">{market.title}</div>
                                            <div className="text-zinc-500 dark:text-zinc-400 text-xs mt-0.5 flex items-center gap-2">
                                                <span className="font-mono">{market.id}</span>
                                                <span>&bull;</span>
                                                <span className="bg-zinc-100 dark:bg-zinc-800 px-1.5 py-0.5 rounded text-zinc-600 dark:text-zinc-300">{market.category}</span>
                                                <span>&bull;</span>
                                                <span>Closes: {market.closes}</span>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        {market.status === 'Active' && <Badge type="success">{market.status}</Badge>}
                                        {market.status === 'Resolving' && <Badge type="warning">{market.status}</Badge>}
                                        {market.status === 'Resolved' && <Badge type="neutral">{market.status}</Badge>}
                                    </td>
                                    <td className="px-6 py-4 text-zinc-900 dark:text-zinc-300 font-medium">
                                        {market.volume}
                                    </td>
                                    <td className="px-6 py-4 text-zinc-600 dark:text-zinc-400">
                                        {market.liquidity}
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            {market.status === 'Resolving' && (
                                                <button className="text-xs font-semibold bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 px-3 py-1.5 rounded-lg border border-indigo-200 dark:border-indigo-800/50 hover:bg-indigo-100 dark:hover:bg-indigo-500/20 transition-colors">
                                                    Resolve
                                                </button>
                                            )}
                                            <button className="p-2 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors">
                                                <MoreHorizontal className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

function MetricCard({ title, value, icon }: { title: string, value: string, icon: React.ReactNode }) {
    return (
        <div className="bg-white dark:bg-zinc-900 p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-100 dark:border-zinc-800 flex items-center justify-center">
                {icon}
            </div>
            <div>
                <div className="text-zinc-500 dark:text-zinc-400 text-sm font-medium">{title}</div>
                <div className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">{value}</div>
            </div>
        </div>
    );
}

function Badge({ children, type }: { children: React.ReactNode, type: 'success' | 'warning' | 'danger' | 'neutral' }) {
    const styles = {
        success: "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800/50",
        warning: "bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-800/50",
        danger: "bg-rose-50 dark:bg-rose-500/10 text-rose-700 dark:text-rose-400 border-rose-200 dark:border-rose-800/50",
        neutral: "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 border-zinc-200 dark:border-zinc-700",
    };
    return (
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${styles[type]}`}>
            {children}
        </span>
    );
}
