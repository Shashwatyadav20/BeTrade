import { Bell, Search, User, ChevronDown } from "lucide-react";

export default function Header() {
  return (
    <header className="h-20 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between px-8 sticky top-0 z-10 transition-colors">
      <div className="flex items-center gap-4 flex-1">
        <div className="relative group max-w-md w-full">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-zinc-400 group-focus-within:text-indigo-500 transition-colors" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-2.5 border border-zinc-200 dark:border-zinc-800 rounded-xl leading-5 bg-zinc-50 dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 dark:focus:ring-indigo-400 sm:text-sm transition-all shadow-sm"
            placeholder="Search markets, users, transactions..."
          />
        </div>
      </div>

      <div className="flex items-center gap-6">
        <button className="relative p-2 rounded-full text-zinc-400 hover:text-zinc-500 dark:hover:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-all">
          <span className="absolute top-1.5 right-1.5 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-white dark:ring-zinc-950" />
          <Bell className="h-6 w-6" />
        </button>

        <div className="h-8 w-px bg-zinc-200 dark:bg-zinc-800"></div>

        <button className="flex items-center gap-3 hover:opacity-80 transition-opacity">
          <div className="w-10 h-10 rounded-full bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center border border-indigo-200 dark:border-indigo-800">
            <User className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
          </div>
          <div className="hidden md:flex flex-col items-start translate-y-0.5">
            <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 leading-none">Super Admin</span>
            <span className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">Admin Dashboard</span>
          </div>
          <ChevronDown className="w-4 h-4 text-zinc-400 hidden md:block" />
        </button>
      </div>
    </header>
  );
}
