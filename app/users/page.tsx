"use client";

import { Search, Filter, MoreVertical, ShieldAlert, CheckCircle2, XCircle } from "lucide-react";

const users = [
  { id: "USR-001", name: "Kwame Mensah", email: "kwame.m@example.com", kyc: "Level 2", status: "Active", risk: "Low", joined: "Oct 12, 2025" },
  { id: "USR-002", name: "Abena Osei", email: "abena.o@example.com", kyc: "Pending", status: "Under Review", risk: "Medium", joined: "Nov 05, 2025" },
  { id: "USR-003", name: "Kofi Annan", email: "kofi.a@example.com", kyc: "Level 3", status: "Active", risk: "Low", joined: "Sep 22, 2025" },
  { id: "USR-004", name: "Ama Serwaa", email: "ama.s@example.com", kyc: "Level 1", status: "Suspended", risk: "High", joined: "Dec 01, 2025" },
  { id: "USR-005", name: "Yaw Boakye", email: "yaw.b@example.com", kyc: "Level 2", status: "Active", risk: "Low", joined: "Dec 15, 2025" },
];

export default function UserManagement() {
  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
            User Management
          </h1>
          <p className="text-zinc-500 dark:text-zinc-400 mt-1">
            Manage user profiles, review KYC applications, and monitor account statuses.
          </p>
        </div>
        <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-xl font-medium transition-colors shadow-sm shadow-indigo-500/20">
          Export Users (CSV)
        </button>
      </div>

      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-sm overflow-hidden flex flex-col">
        <div className="p-5 border-b border-zinc-200 dark:border-zinc-800 flex flex-col sm:flex-row gap-4 justify-between items-center bg-zinc-50/50 dark:bg-zinc-900/50">
          <div className="relative w-full sm:max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
            <input 
              type="text" 
              placeholder="Search users by name, email, ID..." 
              className="w-full pl-9 pr-4 py-2 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-shadow text-zinc-900 dark:text-zinc-100 placeholder-zinc-400"
            />
          </div>
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button className="flex-1 sm:flex-none flex items-center gap-2 justify-center px-4 py-2 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors">
              <Filter className="h-4 w-4" />
              Filter
            </button>
            <select className="flex-1 sm:flex-none px-4 py-2 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg text-sm font-medium text-zinc-700 dark:text-zinc-300 focus:outline-none focus:ring-2 focus:ring-indigo-500">
              <option>All Statuses</option>
              <option>Active</option>
              <option>Pending KYC</option>
              <option>Suspended</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-zinc-50 dark:bg-zinc-900/50 text-zinc-500 dark:text-zinc-400 font-medium border-b border-zinc-200 dark:border-zinc-800">
              <tr>
                <th className="px-6 py-4">User Details</th>
                <th className="px-6 py-4">KYC Level</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Risk Profile</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-zinc-50/50 dark:hover:bg-zinc-800/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-700 dark:text-indigo-400 font-bold border border-indigo-200 dark:border-indigo-800/50">
                        {user.name.charAt(0)}
                      </div>
                      <div>
                        <div className="font-medium text-zinc-900 dark:text-zinc-100">{user.name}</div>
                        <div className="text-zinc-500 dark:text-zinc-400 text-xs">{user.email} &bull; {user.id}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700">
                      {user.kyc}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    {user.status === 'Active' && <Badge type="success">{user.status}</Badge>}
                    {user.status === 'Under Review' && <Badge type="warning">{user.status}</Badge>}
                    {user.status === 'Suspended' && <Badge type="danger">{user.status}</Badge>}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-zinc-600 dark:text-zinc-400">
                      {user.risk === 'Low' && <CheckCircle2 className="w-4 h-4 text-emerald-500" />}
                      {user.risk === 'Medium' && <ShieldAlert className="w-4 h-4 text-amber-500" />}
                      {user.risk === 'High' && <XCircle className="w-4 h-4 text-rose-500" />}
                      {user.risk}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-2 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors">
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="p-4 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-between text-sm text-zinc-500 dark:text-zinc-400">
          Showing 1 to 5 of 24,593 users
          <div className="flex gap-1">
            <button className="px-3 py-1 rounded-md border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800 disabled:opacity-50">Prev</button>
            <button className="px-3 py-1 rounded-md border border-zinc-200 dark:border-zinc-800 bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-medium">1</button>
            <button className="px-3 py-1 rounded-md border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800">2</button>
            <button className="px-3 py-1 rounded-md border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Badge({ children, type }: { children: React.ReactNode, type: 'success' | 'warning' | 'danger' }) {
  const styles = {
    success: "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800/50",
    warning: "bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-800/50",
    danger: "bg-rose-50 dark:bg-rose-500/10 text-rose-700 dark:text-rose-400 border-rose-200 dark:border-rose-800/50",
  };
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${styles[type]}`}>
      {children}
    </span>
  );
}
