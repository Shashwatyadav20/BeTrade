"use client";

import { AlertTriangle, ShieldCheck, ToggleRight, Search, FileText, Ban } from "lucide-react";
import { useState } from "react";

const alerts = [
  { id: "ALT-892", user: "USR-004 (Ama Serwaa)", type: "Large Deposit Flag", amount: "₵ 50,000", time: "10 mins ago", severity: "High", status: "Unresolved" },
  { id: "ALT-891", user: "USR-089 (John Doe)", type: "Multiple Failed Logins", amount: "-", time: "1 hour ago", severity: "Medium", status: "Investigating" },
  { id: "ALT-888", user: "USR-112 (Alice D.)", type: "Rapid Trading Pattern", amount: "₵ 12,000", time: "3 hours ago", severity: "Low", status: "Resolved" },
];

export default function ComplianceRisk() {
  const [kycEnabled, setKycEnabled] = useState(true);
  const [depositLimit, setDepositLimit] = useState(true);

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 flex items-center gap-3">
            Compliance & Risk <ShieldCheck className="w-8 h-8 text-emerald-500" />
          </h1>
          <p className="text-zinc-500 dark:text-zinc-400 mt-1">
            Monitor suspicious activity, manage regional compliance rules, and set risk limits.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Alerts Section */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-sm overflow-hidden flex flex-col">
            <div className="p-5 border-b border-zinc-200 dark:border-zinc-800 flex justify-between items-center bg-zinc-50/50 dark:bg-zinc-900/50">
              <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-500" />
                Suspicious Activity Alerts
              </h2>
              <button className="text-sm text-indigo-600 dark:text-indigo-400 font-medium hover:underline">
                View All
              </button>
            </div>
            
            <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
              {alerts.map((alert) => (
                <div key={alert.id} className="p-5 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className={`p-2 rounded-lg ${
                        alert.severity === 'High' ? 'bg-rose-100 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400' :
                        alert.severity === 'Medium' ? 'bg-amber-100 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400' :
                        'bg-blue-100 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400'
                      }`}>
                        <AlertTriangle className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="font-semibold text-zinc-900 dark:text-zinc-100">{alert.type}</div>
                        <div className="text-sm text-zinc-500 dark:text-zinc-400 mt-1 flex flex-wrap gap-x-4 gap-y-1">
                          <span>User: <span className="text-zinc-700 dark:text-zinc-300 font-medium">{alert.user}</span></span>
                          {alert.amount !== '-' && <span>Amount: <span className="text-zinc-700 dark:text-zinc-300 font-medium">{alert.amount}</span></span>}
                          <span>{alert.time}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <div className={`text-xs font-semibold px-2 py-1 rounded-full border ${
                        alert.status === 'Unresolved' ? 'bg-rose-50 border-rose-200 text-rose-700 dark:bg-rose-500/10 dark:border-rose-800 dark:text-rose-400' :
                        alert.status === 'Investigating' ? 'bg-amber-50 border-amber-200 text-amber-700 dark:bg-amber-500/10 dark:border-amber-800 dark:text-amber-400' :
                        'bg-emerald-50 border-emerald-200 text-emerald-700 dark:bg-emerald-500/10 dark:border-emerald-800 dark:text-emerald-400'
                      }`}>
                        {alert.status}
                      </div>
                      {alert.status === 'Unresolved' && (
                        <button className="text-xs font-medium text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300">
                          Review Case &rarr;
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Regional Controls */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-6 rounded-2xl shadow-sm">
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-4 flex items-center gap-2">
              <ToggleRight className="w-5 h-5 text-indigo-500" />
              Regional Controls (Ghana)
            </h2>
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium text-zinc-900 dark:text-zinc-100">Strict KYC Requirements</div>
                  <div className="text-xs text-zinc-500 dark:text-zinc-400">Require LV2 KYC for any trades.</div>
                </div>
                <button 
                  onClick={() => setKycEnabled(!kycEnabled)}
                  className={`w-11 h-6 rounded-full transition-colors relative ${kycEnabled ? 'bg-indigo-600' : 'bg-zinc-300 dark:bg-zinc-700'}`}
                >
                  <span className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${kycEnabled ? 'left-6' : 'left-1'}`} />
                </button>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium text-zinc-900 dark:text-zinc-100">Daily Deposit Limits</div>
                  <div className="text-xs text-zinc-500 dark:text-zinc-400">Cap daily mobile money deposits.</div>
                </div>
                <button 
                  onClick={() => setDepositLimit(!depositLimit)}
                  className={`w-11 h-6 rounded-full transition-colors relative ${depositLimit ? 'bg-indigo-600' : 'bg-zinc-300 dark:bg-zinc-700'}`}
                >
                  <span className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${depositLimit ? 'left-6' : 'left-1'}`} />
                </button>
              </div>
            </div>
            <button className="w-full mt-6 py-2 bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300 rounded-xl text-sm font-medium transition-colors">
              Manage All Regions
            </button>
          </div>

          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-6 rounded-2xl shadow-sm">
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Quick Actions</h2>
            <div className="space-y-2">
              <button className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-zinc-50 dark:hover:bg-zinc-800 border border-transparent hover:border-zinc-200 dark:hover:border-zinc-700 transition-all text-left">
                <FileText className="w-5 h-5 text-blue-500" />
                <div>
                  <div className="text-sm font-medium text-zinc-900 dark:text-zinc-100">Export Audit Log</div>
                  <div className="text-xs text-zinc-500 dark:text-zinc-400">Download last 30 days</div>
                </div>
              </button>
              <button className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-rose-50 dark:hover:bg-rose-500/10 border border-transparent hover:border-rose-200 dark:hover:border-rose-900/50 transition-all text-left group">
                <Ban className="w-5 h-5 text-zinc-400 group-hover:text-rose-500" />
                <div>
                  <div className="text-sm font-medium text-zinc-900 dark:text-zinc-100 group-hover:text-rose-600 dark:group-hover:text-rose-400">Emergency Halt</div>
                  <div className="text-xs text-zinc-500 dark:text-zinc-400 group-hover:text-rose-500/70 dark:group-hover:text-rose-400/70">Pause all trading</div>
                </div>
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
