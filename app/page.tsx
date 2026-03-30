"use client";

import { 
  ArrowUpRight, 
  ArrowDownRight, 
  Users, 
  Activity, 
  Wallet,
  AlertTriangle,
  TrendingUp
} from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Mon', volume: 4000, users: 2400 },
  { name: 'Tue', volume: 3000, users: 1398 },
  { name: 'Wed', volume: 2000, users: 9800 },
  { name: 'Thu', volume: 2780, users: 3908 },
  { name: 'Fri', volume: 1890, users: 4800 },
  { name: 'Sat', volume: 2390, users: 3800 },
  { name: 'Sun', volume: 3490, users: 4300 },
];

export default function Dashboard() {
  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
          Overview
        </h1>
        <p className="text-zinc-500 dark:text-zinc-400">
          Monitor platform performance, liquidity, and active markets in real-time.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard 
          title="Total Volume (24h)" 
          value="₵ 1.24M" 
          trend="+12.5%" 
          isPositive={true} 
          icon={<Activity className="w-5 h-5 text-indigo-500" />} 
        />
        <StatCard 
          title="Total Liquidity" 
          value="₵ 4.50M" 
          trend="+5.2%" 
          isPositive={true} 
          icon={<Wallet className="w-5 h-5 text-emerald-500" />} 
        />
        <StatCard 
          title="Active Users" 
          value="24,593" 
          trend="+18.1%" 
          isPositive={true} 
          icon={<Users className="w-5 h-5 text-blue-500" />} 
        />
        <StatCard 
          title="Flagged Activity" 
          value="24" 
          trend="-2.4%" 
          isPositive={false} 
          icon={<AlertTriangle className="w-5 h-5 text-amber-500" />} 
          alert
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Trading Volume Over Time</h2>
            <select className="bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-sm rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-indigo-500">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
              <option>This Year</option>
            </select>
          </div>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorVolume" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#3f3f46" opacity={0.2} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#a1a1aa', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#a1a1aa', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#18181b', borderRadius: '12px', border: 'none', color: '#fff' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Area type="monotone" dataKey="volume" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorVolume)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 shadow-sm flex flex-col">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-6">Trending Markets</h2>
          <div className="flex-1 space-y-4">
            <TrendingMarket 
              title="Will Ghana win the AFCON 2025?"
              volume="₵ 450K"
              probability="Yes 65%"
              pColor="text-emerald-500"
            />
            <TrendingMarket 
              title="Next Central Bank Rate cut?"
              volume="₵ 320K"
              probability="Yes 42%"
              pColor="text-rose-500"
            />
            <TrendingMarket 
              title="BTC > $100k by Next Month?"
              volume="₵ 210K"
              probability="Yes 88%"
              pColor="text-emerald-500"
            />
            <TrendingMarket 
              title="Election: Party A retains majority?"
              volume="₵ 890K"
              probability="Yes 51%"
              pColor="text-indigo-500"
            />
          </div>
          <button className="mt-6 w-full py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 text-sm font-medium text-zinc-600 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors">
            View All Markets
          </button>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, trend, isPositive, icon, alert }: { title: string, value: string, trend: string, isPositive: boolean, icon: React.ReactNode, alert?: boolean }) {
  return (
    <div className={`bg-white dark:bg-zinc-900 p-6 rounded-2xl border ${alert ? 'border-amber-200 dark:border-amber-900/50 shadow-amber-500/10' : 'border-zinc-200 dark:border-zinc-800'} shadow-sm relative overflow-hidden group hover:shadow-md transition-shadow`}>
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 rounded-xl ${alert ? 'bg-amber-100 dark:bg-amber-500/10' : 'bg-zinc-100 dark:bg-zinc-800'}`}>
          {icon}
        </div>
        <div className={`flex items-center gap-1 text-sm font-medium ${alert ? 'text-amber-600 dark:text-amber-400' : isPositive ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
          {isPositive ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
          {trend}
        </div>
      </div>
      <div>
        <div className="text-3xl font-bold text-zinc-900 dark:text-zinc-100 mb-1">{value}</div>
        <div className="text-sm font-medium text-zinc-500 dark:text-zinc-400">{title}</div>
      </div>
      <div className={`absolute -right-6 -bottom-6 w-24 h-24 rounded-full opacity-20 blur-2xl group-hover:opacity-30 transition-opacity ${alert ? 'bg-amber-500' : 'bg-indigo-500'}`}></div>
    </div>
  );
}

function TrendingMarket({ title, volume, probability, pColor }: { title: string, volume: string, probability: string, pColor: string }) {
  return (
    <div className="group flex items-center justify-between p-3 rounded-xl hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors cursor-pointer border border-transparent hover:border-zinc-200 dark:hover:border-zinc-800">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center">
          <TrendingUp className="w-4 h-4 text-zinc-500 dark:text-zinc-400" />
        </div>
        <div>
          <div className="text-sm font-medium text-zinc-900 dark:text-zinc-100 line-clamp-1">{title}</div>
          <div className="text-xs text-zinc-500 dark:text-zinc-400">Vol: {volume}</div>
        </div>
      </div>
      <div className={`text-sm font-bold ${pColor} whitespace-nowrap`}>
        {probability}
      </div>
    </div>
  );
}
