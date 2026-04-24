"use client";

import { 
  LayoutDashboard, 
  Code2, 
  Briefcase, 
  Users, 
  LogOut, 
  ChevronRight,
  Zap,
  UserPlus
} from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type AdminSidebarProps = {
  activeView: "development" | "business" | "client" | "add-user";
  setActiveView: (view: "development" | "business" | "client" | "add-user") => void;
  userName: string | null;
  handleLogout: () => void;
};

const menuItems = [
  { 
    id: "development", 
    label: "Development", 
    icon: Code2, 
    gradient: "from-blue-500 to-indigo-600" 
  },
  { 
    id: "business", 
    label: "Business", 
    icon: Briefcase, 
    gradient: "from-purple-500 to-pink-600" 
  },
  { 
    id: "client", 
    label: "Client", 
    icon: Users, 
    gradient: "from-emerald-500 to-teal-600" 
  },
  { 
    id: "add-user", 
    label: "Add User", 
    icon: UserPlus, 
    gradient: "from-orange-500 to-amber-600" 
  },
] as const;

export default function AdminSidebar({ 
  activeView, 
  setActiveView, 
  userName, 
  handleLogout 
}: AdminSidebarProps) {
  return (
    <aside className="fixed left-0 top-0 h-screen w-72 bg-slate-950 border-r border-slate-800 flex flex-col z-50">
      {/* Brand Header */}
      <div className="p-8 flex items-center gap-3">
        <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-violet-600 flex items-center justify-center shadow-[0_0_20px_rgba(99,102,241,0.4)]">
          <Zap className="text-white h-6 w-6" />
        </div>
        <div className="flex flex-col">
          <span className="text-xl font-bold text-white tracking-tight">SnapStaff</span>
          <span className="text-xs font-medium text-indigo-400 tracking-widest uppercase">Admin Panel</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 space-y-2">
        {menuItems.map((item) => {
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id)}
              className={cn(
                "w-full group relative flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all duration-300",
                isActive 
                  ? "bg-slate-900/50 text-white shadow-lg" 
                  : "text-slate-400 hover:text-white hover:bg-slate-900/30"
              )}
            >
              {/* Active Indicator Gradient */}
              {isActive && (
                <motion.div
                  layoutId="sidebar-active"
                  className={cn("absolute inset-0 rounded-xl bg-gradient-to-r opacity-10", item.gradient)}
                />
              )}
              
              <div className={cn(
                "p-2 rounded-lg transition-colors duration-300",
                isActive ? cn("bg-gradient-to-tr text-white", item.gradient) : "bg-slate-800 text-slate-500 group-hover:bg-slate-700"
              )}>
                <item.icon className="h-5 w-5" />
              </div>
              
              <span className="font-medium">{item.label}</span>
              
              {isActive && (
                <motion.div 
                  initial={{ opacity: 0, x: -5 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="ml-auto"
                >
                  <ChevronRight className="h-4 w-4 text-indigo-400" />
                </motion.div>
              )}
            </button>
          );
        })}
      </nav>

      {/* Profile & Logout */}
      <div className="p-4 mt-auto">
        <div className="p-4 rounded-2xl bg-slate-900/50 border border-slate-800">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-slate-700 to-slate-800 border border-slate-700 flex items-center justify-center text-white font-bold">
              {userName?.charAt(0).toUpperCase() || "A"}
            </div>
            <div className="flex flex-col overflow-hidden">
              <span className="text-sm font-semibold text-white truncate">{userName || "Admin User"}</span>
              <span className="text-xs text-slate-500">Super Administrator</span>
            </div>
          </div>
          
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white transition-all duration-300 text-sm font-medium border border-red-500/20"
          >
            <LogOut className="h-4 w-4" />
            Sign Out
          </button>
        </div>
      </div>
    </aside>
  );
}
