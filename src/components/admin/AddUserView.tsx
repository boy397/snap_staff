"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  UserPlus, 
  Mail, 
  User, 
  ShieldCheck, 
  Trophy,
  AlertCircle,
  CheckCircle2,
  ArrowRight
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type Role = "developer" | "client" | "bde";

export default function AddUserView() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "developer" as Role,
    isTeamLeader: false,
  });
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; message: string } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const showFeedback = (type: "success" | "error", message: string) => {
    setFeedback({ type, message });
    setTimeout(() => setFeedback(null), 3000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    if (formData.name && formData.email) {
      showFeedback("success", `User ${formData.name} added successfully as ${formData.role}!`);
      setFormData({
        name: "",
        email: "",
        role: "developer",
        isTeamLeader: false,
      });
    } else {
      showFeedback("error", "Please fill in all required fields.");
    }
    
    setIsSubmitting(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Feedback Toast */}
      <AnimatePresence mode="wait">
        {feedback && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className={cn(
              "fixed top-8 left-1/2 -translate-x-1/2 z-[100] px-6 py-4 rounded-2xl shadow-2xl font-medium flex items-center gap-3 border backdrop-blur-xl",
              feedback.type === "success" 
                ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400" 
                : "bg-rose-500/10 border-rose-500/20 text-rose-400"
            )}
          >
            {feedback.type === "success" ? (
              <CheckCircle2 className="h-5 w-5" />
            ) : (
              <AlertCircle className="h-5 w-5" />
            )}
            {feedback.message}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-3">
          <div className="h-12 w-12 rounded-2xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20">
            <UserPlus className="h-6 w-6 text-indigo-400" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white tracking-tight">Add New User</h1>
            <p className="text-slate-400">Onboard new team members and clients to the platform.</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Form Section */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-3 p-8 rounded-3xl bg-slate-900/50 border border-slate-800 backdrop-blur-sm relative overflow-hidden group"
        >
          {/* Subtle Glow */}
          <div className="absolute -top-24 -right-24 w-48 h-48 bg-indigo-600/10 blur-[80px] rounded-full group-hover:bg-indigo-600/20 transition-colors duration-700" />
          
          <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
            <div className="space-y-4">
              <div className="grid gap-2">
                <Label htmlFor="name" className="text-slate-300 ml-1 flex items-center gap-2">
                  <User className="h-4 w-4 text-indigo-400/70" />
                  Full Name
                </Label>
                <Input
                  id="name"
                  placeholder="e.g. John Doe"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="bg-slate-950/50 border-slate-700 h-12 focus:border-indigo-500/50 focus:ring-indigo-500/20 transition-all"
                  required
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="email" className="text-slate-300 ml-1 flex items-center gap-2">
                  <Mail className="h-4 w-4 text-indigo-400/70" />
                  Email Address
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="bg-slate-950/50 border-slate-700 h-12 focus:border-indigo-500/50 focus:ring-indigo-500/20 transition-all"
                  required
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="role" className="text-slate-300 ml-1 flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-indigo-400/70" />
                  Assign Role
                </Label>
                <Select
                  value={formData.role}
                  onValueChange={(val: Role) => setFormData({ ...formData, role: val })}
                >
                  <SelectTrigger className="w-full bg-slate-950/50 border-slate-700 h-12 text-slate-200">
                    <SelectValue placeholder="Select a role" />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-900 border-slate-800 text-slate-200">
                    <SelectItem value="developer">Developer</SelectItem>
                    <SelectItem value="client">Client</SelectItem>
                    <SelectItem value="bde">Business Development Executive (BDE)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <AnimatePresence>
                {formData.role === "bde" && (
                  <motion.div
                    initial={{ opacity: 0, height: 0, marginTop: 0 }}
                    animate={{ opacity: 1, height: "auto", marginTop: 16 }}
                    exit={{ opacity: 0, height: 0, marginTop: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="flex items-center gap-3 p-4 rounded-2xl bg-indigo-500/5 border border-indigo-500/20">
                      <Checkbox
                        id="team-leader"
                        checked={formData.isTeamLeader}
                        onCheckedChange={(checked) => setFormData({ ...formData, isTeamLeader: !!checked })}
                        className="h-5 w-5 border-indigo-500/50 data-[state=checked]:bg-indigo-500"
                      />
                      <div className="grid gap-1.5 leading-none">
                        <Label
                          htmlFor="team-leader"
                          className="text-sm font-semibold text-white flex items-center gap-2 cursor-pointer"
                        >
                          <Trophy className="h-4 w-4 text-amber-400" />
                          Assign as Team Leader
                        </Label>
                        <p className="text-xs text-slate-400">
                          This will grant team management privileges within the BDE module.
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Button 
              type="submit" 
              disabled={isSubmitting}
              className="w-full h-12 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-bold rounded-xl shadow-[0_0_20px_rgba(79,70,229,0.4)] transition-all group active:scale-[0.98]"
            >
              {isSubmitting ? (
                <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <div className="flex items-center gap-2">
                  Add User Access
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </div>
              )}
            </Button>
          </form>
        </motion.div>

        {/* Info/Preview Section */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-2 flex flex-col gap-6"
        >
          <div className="p-6 rounded-3xl bg-slate-900/50 border border-slate-800 backdrop-blur-sm flex-1">
            <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-indigo-400" />
              Role Permissions
            </h2>
            <div className="space-y-4">
              {[
                { role: "Developer", desc: "Access to project hub, task management, and build logs." },
                { role: "Client", desc: "View project milestones, invoices, and communication channels." },
                { role: "BDE", desc: "Lead generation, client acquisition, and performance metrics." }
              ].map((info, i) => (
                <div key={i} className="p-4 rounded-2xl bg-slate-950/50 border border-slate-800/50">
                  <p className="text-sm font-bold text-white mb-1">{info.role}</p>
                  <p className="text-xs text-slate-400 leading-relaxed">{info.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-gradient-to-br from-indigo-600/20 to-violet-600/20 border border-indigo-500/20 backdrop-blur-sm">
            <h2 className="text-white font-bold mb-2 flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-indigo-300" />
              Quick Note
            </h2>
            <p className="text-sm text-indigo-200/70 leading-relaxed">
              New users will receive an automated invitation email to set up their password and complete their profile registration.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
