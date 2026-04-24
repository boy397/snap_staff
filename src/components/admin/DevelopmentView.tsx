"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Code2, 
  Layers, 
  Activity, 
  CheckCircle2, 
  Clock, 
  AlertCircle,
  Plus,
  ArrowUpRight
} from "lucide-react";
import { cn } from "@/lib/utils";

const projects = [
  {
    name: "SnapStaff Website",
    type: "Web Design",
    progress: 75,
    status: "In Progress",
    tasks: 12,
    completedTasks: 9,
    priority: "High",
    gradient: "from-blue-500 to-indigo-600"
  },
  {
    name: "Admin Dashboard UI",
    type: "Software Build",
    progress: 40,
    status: "In Progress",
    tasks: 20,
    completedTasks: 8,
    priority: "Medium",
    gradient: "from-cyan-500 to-blue-600"
  },
  {
    name: "Mobile App API",
    type: "Backend",
    progress: 100,
    status: "Completed",
    tasks: 15,
    completedTasks: 15,
    priority: "High",
    gradient: "from-emerald-500 to-teal-600"
  }
];

const updates = [
  { id: 1, user: "John Doe", action: "pushed to main", project: "SnapStaff Website", time: "2h ago" },
  { id: 2, user: "Sarah Smith", action: "assigned task", project: "Admin Dashboard UI", time: "4h ago" },
  { id: 3, user: "Mike Johnson", action: "completed Sprint 4", project: "Mobile App API", time: "1d ago" },
];

export default function DevelopmentView() {
  const [feedback, setFeedback] = useState<string | null>(null);

  const showFeedback = (msg: string) => {
    setFeedback(msg);
    setTimeout(() => setFeedback(null), 3000);
  };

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

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Development Hub</h1>
          <p className="text-slate-400">Track build progress, updates, and assignments.</p>
        </div>
        <button 
          onClick={() => showFeedback("Opening work assignment portal...")}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 text-white font-medium hover:bg-indigo-500 transition-colors shadow-[0_0_20px_rgba(79,70,229,0.4)]"
        >
          <Plus className="h-5 w-5" />
          Assign Work
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: "Active Projects", value: "8", icon: Layers, color: "text-blue-400" },
          { label: "Tasks Completed", value: "142", icon: CheckCircle2, color: "text-emerald-400" },
          { label: "Pending Reviews", value: "5", icon: Clock, color: "text-amber-400" },
          { label: "System Health", value: "99.9%", icon: Activity, color: "text-rose-400" },
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            onClick={() => showFeedback(`Viewing ${stat.label} details...`)}
            className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-slate-700 transition-colors cursor-pointer group"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={cn("p-2 rounded-lg bg-slate-800 transition-colors group-hover:bg-slate-700", stat.color)}>
                <stat.icon className="h-5 w-5" />
              </div>
              <ArrowUpRight className="h-4 w-4 text-slate-500 group-hover:text-white transition-colors" />
            </div>
            <p className="text-sm text-slate-400 font-medium">{stat.label}</p>
            <p className="text-2xl font-bold text-white mt-1">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Projects Progress */}
        <div className="xl:col-span-2 space-y-6">
          <div className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800">
            <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <Code2 className="h-5 w-5 text-indigo-400" />
              Project Progress
            </h2>
            <div className="space-y-8">
              {projects.map((project, i) => (
                <div key={i} className="space-y-3 group cursor-pointer" onClick={() => showFeedback(`Opening ${project.name} build logs...`)}>
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-white font-semibold group-hover:text-indigo-400 transition-colors">{project.name}</h3>
                      <p className="text-xs text-slate-500 uppercase tracking-wider">{project.type}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-white font-bold">{project.progress}%</span>
                      <p className="text-xs text-slate-500">{project.completedTasks}/{project.tasks} tasks</p>
                    </div>
                  </div>
                  <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${project.progress}%` }}
                      transition={{ duration: 1, ease: "easeOut" }}
                      className={cn("h-full bg-gradient-to-r rounded-full", project.gradient)}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Work Updates */}
        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 h-full">
            <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <Activity className="h-5 w-5 text-indigo-400" />
              Work Updates
            </h2>
            <div className="space-y-6">
              {updates.map((update) => (
                <div key={update.id} className="relative pl-6 border-l border-slate-800 cursor-pointer hover:border-indigo-500 transition-colors py-1 group" onClick={() => showFeedback(`Viewing update from ${update.user}...`)}>
                  <div className="absolute left-[-5px] top-2 h-2 w-2 rounded-full bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.6)]" />
                  <p className="text-sm text-slate-300">
                    <span className="font-bold text-white group-hover:text-indigo-400 transition-colors">{update.user}</span> {update.action}
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    {update.project} • {update.time}
                  </p>
                </div>
              ))}
            </div>
            <button 
              onClick={() => showFeedback("Loading all activity logs...")}
              className="w-full mt-8 py-2 text-sm font-medium text-slate-400 hover:text-white transition-colors border border-dashed border-slate-800 rounded-lg hover:border-slate-700"
            >
              View All Activity
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
