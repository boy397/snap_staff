"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  TrendingUp, 
  Target, 
  Users, 
  DollarSign, 
  PieChart,
  ArrowUpRight,
  ArrowDownRight,
  Search,
  Filter,
  AlertCircle,
  ChevronRight,
  User,
  Briefcase,
  BarChart3,
  Award,
  Zap,
  LayoutDashboard
} from "lucide-react";
import { cn } from "@/lib/utils";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from "recharts";

type TeamMember = {
  id: number;
  name: string;
  role: string;
  joinedDate: string;
};

type TeamLead = {
  id: number;
  name: string;
  department: string;
  members: TeamMember[];
  avatar: string;
};

type BDEMetrics = {
  id: number;
  name: string;
  leads: number;
  prospects: number;
  targetAccomplished: number;
  revenueGenerated: string;
  performance: number; // 0-100
};

const revenueData = [
  { name: 'Jan', revenue: 4000, targets: 2400 },
  { name: 'Feb', revenue: 3000, targets: 1398 },
  { name: 'Mar', revenue: 2000, targets: 9800 },
  { name: 'Apr', revenue: 2780, targets: 3908 },
  { name: 'May', revenue: 1890, targets: 4800 },
  { name: 'Jun', revenue: 2390, targets: 3800 },
];

const activeLeads = [
  { name: "Global Tech Inc", status: "Prospect", value: "$45,000", lead: "Alex Rivera", priority: "High" },
  { name: "Innovate AI", status: "Qualified", value: "$12,000", lead: "Sarah Chen", priority: "Medium" },
  { name: "Urban Store", status: "Contacted", value: "$8,500", lead: "Mike Ross", priority: "Low" },
];

const teamLeads: TeamLead[] = [
  {
    id: 1,
    name: "Alex Rivera",
    department: "Sales Development",
    avatar: "AR",
    members: [
      { id: 101, name: "Jessica Smith", role: "Sr. BDE", joinedDate: "Jan 2024" },
      { id: 102, name: "David Chen", role: "Junior BDE", joinedDate: "Mar 2024" },
      { id: 103, name: "Ryan Miller", role: "Market Analyst", joinedDate: "Feb 2024" },
    ]
  },
  {
    id: 2,
    name: "Sarah Chen",
    department: "Strategic Partnerships",
    avatar: "SC",
    members: [
      { id: 201, name: "Emily Watson", role: "Account Executive", joinedDate: "Dec 2023" },
      { id: 202, name: "Tom Holland", role: "BDE", joinedDate: "Feb 2024" },
    ]
  },
];

const bdePerformance: BDEMetrics[] = [
  { id: 1, name: "Jessica Smith", leads: 45, prospects: 12, targetAccomplished: 92, revenueGenerated: "$54,000", performance: 88 },
  { id: 2, name: "David Chen", leads: 32, prospects: 8, targetAccomplished: 75, revenueGenerated: "$28,500", performance: 72 },
  { id: 3, name: "Emily Watson", leads: 58, prospects: 20, targetAccomplished: 110, revenueGenerated: "$102,000", performance: 95 },
  { id: 4, name: "Tom Holland", leads: 28, prospects: 5, targetAccomplished: 60, revenueGenerated: "$15,000", performance: 65 },
];

export default function BusinessView() {
  const [activeSubTab, setActiveSubTab] = useState<"overview" | "team-leads" | "bde">("overview");
  const [selectedLeadId, setSelectedLeadId] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const showFeedback = (msg: string) => {
    setFeedback(msg);
    setTimeout(() => setFeedback(null), 3000);
  };

  const selectedLead = teamLeads.find(l => l.id === selectedLeadId);

  return (
    <div className="space-y-8 relative">
      {/* Feedback Toast */}
      <AnimatePresence>
        {feedback && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-8 left-1/2 -translate-x-1/2 z-[100] px-6 py-3 rounded-full bg-indigo-600 text-white shadow-lg font-medium flex items-center gap-2"
          >
            <AlertCircle className="h-4 w-4" />
            {feedback}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header & Sub-Nav */}
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Business Operations</h1>
            <p className="text-slate-400">Track targets, manage teams, and monitor BDE performance.</p>
          </div>
          <div className="flex gap-3">
            <button 
              onClick={() => showFeedback("Generating full report...")}
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-purple-600 text-white font-bold hover:bg-purple-500 transition-all shadow-[0_0_20px_rgba(147,51,234,0.3)]"
            >
              <PieChart className="h-5 w-5" />
              Reports
            </button>
          </div>
        </div>

        <div className="flex gap-1 p-1 bg-slate-950/50 border border-slate-800 rounded-2xl w-fit">
          {[
            { id: "overview", label: "Overview", icon: LayoutDashboard },
            { id: "team-leads", label: "Team Leads", icon: Users },
            { id: "bde", label: "BDE Performance", icon: BarChart3 },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveSubTab(tab.id as any);
                setSelectedLeadId(null);
              }}
              className={cn(
                "flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold transition-all",
                activeSubTab === tab.id 
                  ? "bg-slate-800 text-white shadow-lg shadow-slate-950" 
                  : "text-slate-500 hover:text-white hover:bg-slate-900"
              )}
            >
              <tab.icon className="h-4 w-4" />
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeSubTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
        >
          {activeSubTab === "overview" && (
            <div className="space-y-8">
              {/* Revenue Stats */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { label: "Overall Revenue", value: "$284,500", change: "+12.5%", icon: DollarSign, color: "text-emerald-400", bg: "bg-emerald-500/10" },
                  { label: "Monthly Target", value: "$80,000", change: "85%", icon: Target, color: "text-purple-400", bg: "bg-purple-500/10" },
                  { label: "New Leads", value: "24", change: "+4", icon: Users, color: "text-blue-400", bg: "bg-blue-500/10" },
                  { label: "Conversion Rate", value: "18.2%", change: "+2.1%", icon: TrendingUp, color: "text-rose-400", bg: "bg-rose-500/10" },
                ].map((stat, i) => (
                  <div
                    key={i}
                    className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-slate-700 transition-colors"
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <div className={cn("p-2 rounded-lg", stat.bg, stat.color)}>
                        <stat.icon className="h-5 w-5" />
                      </div>
                      <span className="text-sm font-medium text-slate-400">{stat.label}</span>
                    </div>
                    <div className="flex items-end justify-between">
                      <h3 className="text-2xl font-bold text-white">{stat.value}</h3>
                      <span className="text-xs font-bold px-2 py-1 rounded-lg bg-emerald-500/10 text-emerald-500">
                        {stat.change}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                {/* Revenue Chart */}
                <div className="xl:col-span-2 p-8 rounded-[2rem] bg-slate-900/50 border border-slate-800 shadow-2xl">
                  <div className="flex items-center justify-between mb-8">
                    <h2 className="text-xl font-bold text-white flex items-center gap-2">
                      <TrendingUp className="h-5 w-5 text-purple-400" />
                      Growth Projection
                    </h2>
                  </div>
                  <div className="h-80 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={revenueData}>
                        <defs>
                          <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#9333ea" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="#9333ea" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                        <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                        <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
                        <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '12px' }} />
                        <Area type="monotone" dataKey="revenue" stroke="#9333ea" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Active Leads */}
                <div className="p-8 rounded-[2rem] bg-slate-900/50 border border-slate-800 shadow-2xl">
                  <h2 className="text-xl font-bold text-white mb-6">Hot Leads</h2>
                  <div className="space-y-4">
                    {activeLeads.map((lead, i) => (
                      <div key={i} className="p-5 rounded-2xl bg-slate-800/30 border border-slate-800 hover:border-purple-500/30 transition-all cursor-pointer group">
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="text-white font-bold group-hover:text-purple-400 transition-colors">{lead.name}</h4>
                          <span className="text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full bg-rose-500/10 text-rose-500">
                            {lead.priority}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-slate-400">{lead.lead}</span>
                          <span className="text-white font-black">{lead.value}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeSubTab === "team-leads" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 h-[600px]">
              {/* Lead List */}
              <div className="space-y-4 overflow-y-auto pr-4 custom-scrollbar">
                <h2 className="text-xl font-bold text-white mb-6">Team Leadership</h2>
                {teamLeads.map((lead) => (
                  <div
                    key={lead.id}
                    onClick={() => setSelectedLeadId(lead.id)}
                    className={cn(
                      "p-6 rounded-3xl border transition-all cursor-pointer flex items-center justify-between group",
                      selectedLeadId === lead.id 
                        ? "bg-indigo-600 border-indigo-500 shadow-xl shadow-indigo-900/20" 
                        : "bg-slate-900/50 border-slate-800 hover:border-slate-700"
                    )}
                  >
                    <div className="flex items-center gap-4">
                      <div className={cn(
                        "h-14 w-14 rounded-2xl flex items-center justify-center font-bold text-xl transition-all",
                        selectedLeadId === lead.id ? "bg-white text-indigo-600" : "bg-slate-800 text-white"
                      )}>
                        {lead.avatar}
                      </div>
                      <div>
                        <h3 className={cn("font-bold text-lg", selectedLeadId === lead.id ? "text-white" : "text-slate-100")}>{lead.name}</h3>
                        <p className={cn("text-xs font-medium", selectedLeadId === lead.id ? "text-indigo-100" : "text-slate-500")}>{lead.department}</p>
                      </div>
                    </div>
                    <ChevronRight className={cn(
                      "h-5 w-5 transition-transform",
                      selectedLeadId === lead.id ? "text-white translate-x-1" : "text-slate-600"
                    )} />
                  </div>
                ))}
              </div>

              {/* Members List */}
              <div className="p-8 rounded-[2.5rem] bg-slate-950/50 border border-slate-800 shadow-2xl relative overflow-hidden">
                <AnimatePresence mode="wait">
                  {selectedLead ? (
                    <motion.div
                      key={selectedLead.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="h-full flex flex-col"
                    >
                      <div className="flex items-center gap-4 mb-10 pb-6 border-b border-slate-800">
                        <div className="p-3 rounded-2xl bg-indigo-500/10 text-indigo-500">
                          <Users className="h-6 w-6" />
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-white">Team Members</h3>
                          <p className="text-sm text-slate-500">{selectedLead.members.length} Active Members under {selectedLead.name}</p>
                        </div>
                      </div>
                      <div className="space-y-4 flex-1 overflow-y-auto pr-2 custom-scrollbar">
                        {selectedLead.members.map((member) => (
                          <div key={member.id} className="p-5 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-indigo-500/30 transition-all group">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                <div className="h-10 w-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                                  <User className="h-5 w-5" />
                                </div>
                                <div>
                                  <h4 className="text-white font-bold group-hover:text-indigo-400 transition-colors">{member.name}</h4>
                                  <p className="text-xs text-slate-500">{member.role}</p>
                                </div>
                              </div>
                              <span className="text-[10px] font-bold text-slate-600 uppercase tracking-widest">{member.joinedDate}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  ) : (
                    <div className="h-full flex flex-col items-center justify-center text-center p-10 opacity-40">
                      <div className="p-6 rounded-full bg-slate-900 border border-slate-800 mb-6">
                        <Users className="h-12 w-12 text-slate-600" />
                      </div>
                      <h3 className="text-xl font-bold text-white mb-2">No Team Lead Selected</h3>
                      <p className="text-slate-500 text-sm max-w-[200px]">Click on a team lead from the left to view their members.</p>
                    </div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          )}

          {activeSubTab === "bde" && (
            <div className="space-y-8">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-white">BDE Performance Dashboard</h2>
                <div className="flex gap-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                    <input 
                      type="text" 
                      placeholder="Filter by BDE..." 
                      className="bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2 text-sm text-white focus:outline-none focus:border-indigo-500 w-64"
                    />
                  </div>
                  <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-all text-sm font-bold">
                    <Filter className="h-4 w-4" />
                    Month
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {bdePerformance.map((bde) => (
                  <div key={bde.id} className="p-8 rounded-[2rem] bg-slate-900/50 border border-slate-800 hover:border-indigo-500/20 transition-all shadow-2xl relative group overflow-hidden">
                    <div className="absolute top-0 right-0 p-8">
                      <div className="h-16 w-16 flex items-center justify-center relative">
                        <svg className="h-full w-full rotate-[-90deg]" viewBox="0 0 36 36">
                          <circle cx="18" cy="18" r="16" fill="none" className="stroke-slate-800" strokeWidth="2" />
                          <circle cx="18" cy="18" r="16" fill="none" className="stroke-indigo-600" strokeWidth="2" strokeDasharray={`${bde.performance}, 100`} strokeLinecap="round" />
                        </svg>
                        <span className="absolute text-xs font-black text-white">{bde.performance}%</span>
                      </div>
                    </div>

                    <div className="flex flex-col h-full">
                      <div className="flex items-center gap-4 mb-8">
                        <div className="h-12 w-12 rounded-2xl bg-indigo-500/10 text-indigo-500 flex items-center justify-center">
                          <Award className="h-6 w-6" />
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-white group-hover:text-indigo-400 transition-colors">{bde.name}</h3>
                          <p className="text-xs text-slate-500 uppercase tracking-widest font-black">Top Performer</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-6 mb-8">
                        <div className="p-4 rounded-2xl bg-slate-950/50 border border-slate-800">
                          <p className="text-[10px] font-bold text-slate-500 uppercase mb-1">Leads Generated</p>
                          <div className="flex items-center gap-2">
                            <Zap className="h-4 w-4 text-amber-500" />
                            <span className="text-xl font-black text-white">{bde.leads}</span>
                          </div>
                        </div>
                        <div className="p-4 rounded-2xl bg-slate-950/50 border border-slate-800">
                          <p className="text-[10px] font-bold text-slate-500 uppercase mb-1">Prospects</p>
                          <div className="flex items-center gap-2">
                            <Briefcase className="h-4 w-4 text-blue-500" />
                            <span className="text-xl font-black text-white">{bde.prospects}</span>
                          </div>
                        </div>
                        <div className="p-4 rounded-2xl bg-slate-950/50 border border-slate-800">
                          <p className="text-[10px] font-bold text-slate-500 uppercase mb-1">Revenue</p>
                          <div className="flex items-center gap-2">
                            <DollarSign className="h-4 w-4 text-emerald-500" />
                            <span className="text-xl font-black text-white">{bde.revenueGenerated}</span>
                          </div>
                        </div>
                        <div className="p-4 rounded-2xl bg-slate-950/50 border border-slate-800">
                          <p className="text-[10px] font-bold text-slate-500 uppercase mb-1">Target Reached</p>
                          <div className="flex items-center gap-2">
                            <Target className="h-4 w-4 text-rose-500" />
                            <span className="text-xl font-black text-white">{bde.targetAccomplished}%</span>
                          </div>
                        </div>
                      </div>

                      <button 
                        onClick={() => showFeedback(`Opening full analytics for ${bde.name}`)}
                        className="w-full py-3 rounded-xl bg-slate-800 text-white text-xs font-bold hover:bg-slate-700 transition-colors uppercase tracking-widest"
                      >
                        Detailed Analysis
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 5px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #1e293b;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #334155;
        }
      `}</style>
    </div>
  );
}
