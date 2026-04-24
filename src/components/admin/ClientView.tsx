"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Users, 
  Search, 
  MoreHorizontal, 
  Mail, 
  Phone, 
  Globe,
  ExternalLink,
  Plus,
  MessageSquare,
  X,
  UserPlus,
  Briefcase,
  AlertCircle,
  Save,
  Trash2,
  CheckCircle2,
  Circle,
  Layout,
  GitBranch,
  Palette,
  Workflow as WorkflowIcon,
  FileCode,
  Link as LinkIcon,
  Image as ImageIcon
} from "lucide-react";
import { cn } from "@/lib/utils";
import api from "@/services/api";

type Milestone = {
  id: number;
  label: string;
  completed: boolean;
};

type Client = {
  id: number;
  name: string;
  email: string;
  industry: string;
  progress: number;
  status: string;
  projects: number;
  nextMeeting: string;
  avatar: string;
  assignedTo: string;
  description: string;
  milestones: Milestone[];
  architecture: string;
  workflow: string[];
  designTemplates: { name: string; url: string }[];
};

const initialClients: Client[] = [
  {
    id: 1,
    name: "Acme Corp",
    email: "contact@acme.com",
    industry: "Manufacturing",
    progress: 85,
    status: "Active",
    projects: 3,
    nextMeeting: "Tomorrow, 10:00 AM",
    avatar: "AC",
    assignedTo: "Alex Rivera",
    description: "Full-scale ERP implementation for manufacturing plants. Requires integration with legacy inventory systems and real-time reporting dashboards.",
    milestones: [
      { id: 1, label: "Initial Requirement Gathering", completed: true },
      { id: 2, label: "System Architecture Design", completed: true },
      { id: 3, label: "Backend Integration", completed: true },
      { id: 4, label: "Frontend Dashboard Build", completed: false },
    ],
    architecture: "Next.js 14, Node.js, PostgreSQL, Redis for caching. Using Microservices architecture with Docker and Kubernetes.",
    workflow: ["Discovery & Planning", "Design Phase", "Development Sprint 1-4", "UAT & Deployment"],
    designTemplates: [
      { name: "Main Dashboard UI", url: "https://figma.com/design/..." },
      { name: "Inventory Mobile Mockup", url: "https://figma.com/design/..." }
    ]
  },
  {
    id: 2,
    name: "TechFlow",
    email: "hi@techflow.io",
    industry: "SaaS",
    progress: 30,
    status: "Onboarding",
    projects: 1,
    nextMeeting: "Mon, 2:00 PM",
    avatar: "TF",
    assignedTo: "Sarah Chen",
    description: "Developing a custom CRM plugin for their SaaS platform to handle multi-tenant data isolation and advanced analytics.",
    milestones: [
      { id: 1, label: "Project Kickoff", completed: true },
      { id: 2, label: "API Documentation", completed: false },
      { id: 3, label: "Plugin Core Build", completed: false },
    ],
    architecture: "React, TypeScript, AWS Lambda, DynamoDB. Serverless architecture for high scalability.",
    workflow: ["API Spec Definition", "Backend Prototyping", "Frontend Integration"],
    designTemplates: [
      { name: "Plugin Config Page", url: "https://figma.com/design/..." }
    ]
  },
  {
    id: 3,
    name: "Global Logistics",
    email: "ops@globallog.net",
    industry: "Logistics",
    progress: 100,
    status: "Completed",
    projects: 5,
    nextMeeting: "May 12, 11:30 AM",
    avatar: "GL",
    assignedTo: "Mike Ross",
    description: "Complete overhaul of the fleet tracking system. Successfully integrated GPS real-time data and automated routing algorithms.",
    milestones: [
      { id: 1, label: "Fleet Audit", completed: true },
      { id: 2, label: "GPS Integration", completed: true },
      { id: 3, label: "Routing Engine Deployment", completed: true },
    ],
    architecture: "Vue.js, Go, MongoDB, Google Maps API Integration.",
    workflow: ["Field Research", "Algorithm Development", "Beta Testing", "Full Rollout"],
    designTemplates: [
      { name: "Map Tracking UI", url: "https://figma.com/design/..." }
    ]
  },
];

export default function ClientView() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState<string | null>(null);

  const fetchClients = async () => {
    setLoading(true);
    try {
      const response = await api.get("/clients");
      setClients(response.data);
    } catch (error) {
      console.error("Error fetching clients:", error);
      showFeedback("Failed to load clients.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClients();
  }, []);
  
  // Detail Modal Tabs State
  const [activeTab, setActiveTab] = useState<"overview" | "architecture" | "workflow" | "design">("overview");

  // Detail Modal Edit State
  const [editDesc, setEditDesc] = useState("");
  const [editMilestones, setEditMilestones] = useState<Milestone[]>([]);
  const [editArch, setEditArch] = useState("");
  const [editWorkflow, setEditWorkflow] = useState<string[]>([]);
  const [editDesigns, setEditDesigns] = useState<{ name: string; url: string }[]>([]);

  const showFeedback = (msg: string) => {
    setFeedback(msg);
    setTimeout(() => setFeedback(null), 3000);
  };

  const handleOpenDetail = (client: Client) => {
    setSelectedClient(client);
    setEditDesc(client.description);
    setEditMilestones(client.milestones);
    setEditArch(client.architecture);
    setEditWorkflow(client.workflow);
    setEditDesigns(client.designTemplates);
    setIsDetailModalOpen(true);
    setActiveTab("overview");
  };

  const toggleMilestone = (id: number) => {
    const updated = editMilestones.map(m => 
      m.id === id ? { ...m, completed: !m.completed } : m
    );
    setEditMilestones(updated);
  };

  const calculateProgress = (milestones: Milestone[]) => {
    if (milestones.length === 0) return 0;
    const completed = milestones.filter(m => m.completed).length;
    return Math.round((completed / milestones.length) * 100);
  };

  const handleSaveDetails = async () => {
    if (!selectedClient) return;
    
    const newProgress = calculateProgress(editMilestones);
    try {
      const response = await api.put(`/clients/${selectedClient.id}`, {
        description: editDesc, 
        milestones: editMilestones, 
        progress: newProgress,
        architecture: editArch,
        workflow: editWorkflow,
        designTemplates: editDesigns
      });
      
      setClients(clients.map(c => c.id === selectedClient.id ? response.data : c));
      showFeedback("Project assets synced successfully!");
      setIsDetailModalOpen(false);
    } catch (error) {
      showFeedback("Failed to save changes.");
    }
  };

  const handleDeleteClient = async (id: number) => {
    if (confirm("Are you sure you want to delete this client? This action cannot be undone.")) {
      try {
        await api.delete(`/clients/${id}`);
        setClients(clients.filter(c => c.id !== id));
        showFeedback("Client deleted successfully.");
        setIsDetailModalOpen(false);
      } catch (error) {
        showFeedback("Failed to delete client.");
      }
    }
  };

  const addWorkflowStep = () => {
    setEditWorkflow([...editWorkflow, "New Process Step"]);
  };

  const addDesignTemplate = () => {
    setEditDesigns([...editDesigns, { name: "New Design Template", url: "https://figma.com/..." }]);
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
          <h1 className="text-3xl font-bold text-white mb-2">Client Relationship</h1>
          <p className="text-slate-400">Manage client details, project status, and assets.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 text-white font-bold hover:bg-emerald-500 transition-all duration-300 shadow-[0_0_20px_rgba(16,185,129,0.4)] hover:scale-105 active:scale-95"
        >
          <Plus className="h-5 w-5" />
          New Client
        </button>
      </div>

      {/* Search & Filter */}
      <div className="flex gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-500" />
          <input 
            type="text" 
            placeholder="Search clients by name, email, or industry..." 
            className="w-full bg-slate-900 border border-slate-800 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-emerald-500 transition-colors"
          />
        </div>
        <button 
          onClick={() => showFeedback("Filters coming soon!")}
          className="px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-colors"
        >
          Filters
        </button>
      </div>

      {/* Clients Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {clients.map((client, i) => (
          <motion.div
            key={client.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="group p-6 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-emerald-500/50 transition-all duration-300 cursor-pointer"
            onClick={() => handleOpenDetail(client)}
          >
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-600 flex items-center justify-center text-white font-bold text-lg shadow-lg">
                  {client.avatar}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white group-hover:text-emerald-400 transition-colors">{client.name}</h3>
                  <p className="text-sm text-slate-500">{client.industry}</p>
                </div>
              </div>
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  showFeedback("Quick settings coming soon!");
                }}
                className="p-1.5 text-slate-500 hover:text-white transition-colors"
              >
                <MoreHorizontal className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-4 mb-6">
              <div className="flex items-center gap-3 text-sm text-slate-400">
                <Mail className="h-4 w-4" />
                <span>{client.email}</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-400">
                <UserPlus className="h-4 w-4 text-emerald-400" />
                <span>Assigned to: <span className="text-white font-medium">{client.assignedTo}</span></span>
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-400 text-xs truncate italic">
                <Layout className="h-4 w-4 flex-shrink-0" />
                <span>{client.description}</span>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-800">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">Overall Progress</span>
                <span className="text-sm font-bold text-white">{client.progress}%</span>
              </div>
              <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-emerald-500 rounded-full transition-all duration-500" 
                  style={{ width: `${client.progress}%` }}
                />
              </div>
            </div>

            <div className="mt-6 flex gap-2">
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  handleOpenDetail(client);
                }}
                className="flex-1 py-2.5 rounded-xl bg-slate-800 text-white text-xs font-bold hover:bg-slate-700 transition-colors flex items-center justify-center gap-2"
              >
                <ExternalLink className="h-3 w-3" />
                Details
              </button>
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  showFeedback("Calling " + client.assignedTo + " regarding " + client.name);
                }}
                className="flex-1 py-2.5 rounded-xl bg-emerald-500/10 text-emerald-500 text-xs font-bold hover:bg-emerald-500 hover:text-white transition-all duration-300 flex items-center justify-center gap-2 border border-emerald-500/20"
              >
                <Phone className="h-3 w-3" />
                Contact
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* New Client Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden"
            >
              {/* Modal Header */}
              <div className="p-8 border-b border-slate-800 flex items-center justify-between bg-gradient-to-r from-slate-900 to-slate-800">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-2xl bg-emerald-500/10 text-emerald-500">
                    <UserPlus className="h-6 w-6" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white">Add New Client</h2>
                    <p className="text-sm text-slate-400">Fill in the details to register a new client.</p>
                  </div>
                </div>
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="p-2 rounded-xl hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              {/* Modal Body */}
              <form 
                onSubmit={(e) => {
                  e.preventDefault();
                  // Simple logic to add a new client
                  const newClient: Client = {
                    id: Date.now(),
                    name: (e.currentTarget.elements[0] as HTMLInputElement).value,
                    email: (e.currentTarget.elements[1] as HTMLInputElement).value,
                    industry: (e.currentTarget.elements[2] as HTMLSelectElement).value,
                    progress: 0,
                    status: "Active",
                    projects: 1,
                    nextMeeting: "TBD",
                    avatar: (e.currentTarget.elements[0] as HTMLInputElement).value.charAt(0).toUpperCase(),
                    assignedTo: (e.currentTarget.elements[3] as HTMLInputElement).value,
                    description: (e.currentTarget.elements[4] as HTMLTextAreaElement).value,
                    milestones: [
                      { id: 1, label: "Initial Requirement Gathering", completed: false },
                      { id: 2, label: "Project Kickoff", completed: false },
                    ],
                    architecture: "",
                    workflow: [],
                    designTemplates: []
                  };
                  setClients([newClient, ...clients]);
                  showFeedback("New client added successfully!");
                  setIsModalOpen(false);
                }}
                className="p-8 space-y-6"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-400">Client Name</label>
                    <input 
                      required
                      type="text" 
                      placeholder="e.g. Acme Corp" 
                      className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-emerald-500 transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-400">Email Address</label>
                    <input 
                      required
                      type="email" 
                      placeholder="contact@company.com" 
                      className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-emerald-500 transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-400">Industry</label>
                    <select className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-emerald-500 transition-all appearance-none">
                      <option>Technology</option>
                      <option>Manufacturing</option>
                      <option>SaaS</option>
                      <option>Logistics</option>
                      <option>Healthcare</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-400">Assign To</label>
                    <div className="relative">
                      <Users className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                      <input 
                        required
                        type="text" 
                        placeholder="Search team member..." 
                        className="w-full bg-slate-800/50 border border-slate-700 rounded-xl pl-12 pr-4 py-3 text-white focus:outline-none focus:border-emerald-500 transition-all"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-400">Project Description & Needs</label>
                  <textarea 
                    required
                    placeholder="Describe the client's needs and project scope..." 
                    rows={4}
                    className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-emerald-500 transition-all resize-none"
                  />
                </div>

                <div className="flex gap-4 pt-4">
                  <button 
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="flex-1 py-4 rounded-xl bg-slate-800 text-white font-bold hover:bg-slate-700 transition-colors"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    className="flex-1 py-4 rounded-xl bg-emerald-600 text-white font-bold hover:bg-emerald-500 transition-all shadow-lg"
                  >
                    Create Client
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Client Detail Modal */}
      <AnimatePresence>
        {isDetailModalOpen && selectedClient && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsDetailModalOpen(false)}
              className="absolute inset-0 bg-slate-950/90 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              className="relative w-full max-w-5xl bg-slate-900 border border-slate-800 rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col md:flex-row h-[90vh] md:h-[600px] xl:h-[700px]"
            >
              {/* Sidebar Info (Left Column) */}
              <div className="w-full md:w-80 bg-slate-950/50 border-r border-slate-800 p-8 flex flex-col justify-between">
                <div>
                  <div className="flex flex-col items-center text-center mb-10">
                    <div className="h-24 w-24 rounded-[2rem] bg-gradient-to-tr from-emerald-500 to-teal-600 flex items-center justify-center text-white font-bold text-3xl shadow-2xl shadow-emerald-500/20 mb-6">
                      {selectedClient.avatar}
                    </div>
                    <h2 className="text-2xl font-bold text-white leading-tight mb-2">{selectedClient.name}</h2>
                    <div className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-500 text-[10px] font-bold uppercase tracking-wider border border-emerald-500/20 inline-block">
                      {selectedClient.industry}
                    </div>
                  </div>

                  <div className="space-y-8">
                    <div className="space-y-3">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-1">Contact Information</label>
                      <div className="flex items-center gap-3 text-sm text-slate-300 bg-slate-900/50 p-4 rounded-2xl border border-slate-800 hover:border-slate-700 transition-colors group">
                        <Mail className="h-4 w-4 text-emerald-500 group-hover:scale-110 transition-transform" />
                        <span className="truncate">{selectedClient.email}</span>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-1">Assigned Specialist</label>
                      <div className="flex items-center gap-3 text-sm text-slate-300 bg-slate-900/50 p-4 rounded-2xl border border-slate-800 hover:border-slate-700 transition-colors group">
                        <UserPlus className="h-4 w-4 text-indigo-500 group-hover:scale-110 transition-transform" />
                        <span>{selectedClient.assignedTo}</span>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-1">Project Health</label>
                      <div className="p-5 rounded-2xl bg-slate-900/50 border border-slate-800 flex items-center justify-between">
                        <div>
                          <span className="text-3xl font-black text-white">{selectedClient.progress}%</span>
                          <p className="text-[10px] text-slate-500 font-bold uppercase mt-1">Completion</p>
                        </div>
                        <div className="relative h-14 w-14">
                          <svg className="h-full w-full" viewBox="0 0 36 36">
                            <path
                              className="stroke-slate-800"
                              strokeWidth="3"
                              fill="none"
                              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                            />
                            <path
                              className="stroke-emerald-500 transition-all duration-1000"
                              strokeWidth="3"
                              strokeDasharray={`${selectedClient.progress}, 100`}
                              strokeLinecap="round"
                              fill="none"
                              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                            />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-8 border-t border-slate-800/50">
                  <button 
                    onClick={() => handleDeleteClient(selectedClient.id)}
                    className="flex items-center justify-center gap-2 w-full py-4 rounded-2xl bg-rose-500/5 text-rose-500 text-xs font-bold hover:bg-rose-500 hover:text-white transition-all duration-300 border border-rose-500/10 hover:border-rose-500 shadow-lg shadow-rose-950/10"
                  >
                    <Trash2 className="h-4 w-4" />
                    Terminate Project
                  </button>
                </div>
              </div>

              {/* Main Content (Right Column) */}
              <div className="flex-1 flex flex-col overflow-hidden bg-slate-900/30">
                {/* Tabs Header */}
                <div className="flex items-center justify-between px-8 py-5 border-b border-slate-800 bg-slate-950/40 backdrop-blur-sm">
                  <div className="flex gap-2">
                    {[
                      { id: "overview", label: "Overview", icon: Layout },
                      { id: "architecture", label: "Architecture", icon: GitBranch },
                      { id: "workflow", label: "Workflow", icon: WorkflowIcon },
                      { id: "design", label: "Design", icon: Palette },
                    ].map((tab) => (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id as any)}
                        className={cn(
                          "flex items-center gap-2.5 px-5 py-2.5 rounded-xl text-sm font-bold transition-all duration-300",
                          activeTab === tab.id 
                            ? "bg-indigo-600 text-white shadow-xl shadow-indigo-600/20 scale-105" 
                            : "text-slate-400 hover:text-white hover:bg-slate-800/50"
                        )}
                      >
                        <tab.icon className="h-4 w-4" />
                        <span className="hidden lg:inline">{tab.label}</span>
                      </button>
                    ))}
                  </div>
                  <button 
                    onClick={() => setIsDetailModalOpen(false)}
                    className="p-2.5 rounded-xl hover:bg-slate-800 text-slate-400 hover:text-white transition-all duration-300 group"
                  >
                    <X className="h-6 w-6 group-hover:rotate-90 transition-transform duration-300" />
                  </button>
                </div>

                {/* Tab Content */}
                <div className="flex-1 overflow-y-auto p-10 custom-scrollbar scroll-smooth">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeTab}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3 }}
                      className="max-w-4xl mx-auto"
                    >
                      {activeTab === "overview" && (
                        <div className="space-y-10">
                          <div className="space-y-4">
                            <div className="flex items-center justify-between px-1">
                              <label className="text-sm font-bold text-slate-300">Project Requirements & Scope</label>
                              <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest bg-slate-800/50 px-2 py-0.5 rounded">Core Brief</span>
                            </div>
                            <textarea 
                              value={editDesc}
                              onChange={(e) => setEditDesc(e.target.value)}
                              rows={6}
                              className="w-full bg-slate-950/40 border border-slate-800 rounded-3xl px-8 py-6 text-slate-300 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/20 transition-all resize-none leading-relaxed shadow-inner"
                            />
                          </div>
                          <div className="space-y-5">
                            <div className="flex items-center justify-between px-1">
                              <label className="text-sm font-bold text-slate-300">Phase Milestones</label>
                              <button className="text-indigo-400 text-xs font-bold hover:text-indigo-300 transition-colors flex items-center gap-1.5 group">
                                <Plus className="h-3 w-3 group-hover:rotate-90 transition-transform" />
                                Add Milestone
                              </button>
                            </div>
                            <div className="grid grid-cols-1 gap-4">
                              {editMilestones.map((m) => (
                                <div 
                                  key={m.id}
                                  onClick={() => toggleMilestone(m.id)}
                                  className={cn(
                                    "flex items-center gap-5 p-5 rounded-[1.5rem] border transition-all duration-300 cursor-pointer group",
                                    m.completed 
                                      ? "bg-emerald-500/5 border-emerald-500/20 shadow-lg shadow-emerald-500/5" 
                                      : "bg-slate-950/30 border-slate-800 hover:border-slate-700 hover:bg-slate-950/50"
                                  )}
                                >
                                  <div className={cn(
                                    "p-1 rounded-full transition-all duration-500",
                                    m.completed ? "bg-emerald-500/20 text-emerald-500 scale-110" : "text-slate-700"
                                  )}>
                                    {m.completed ? <CheckCircle2 className="h-6 w-6" /> : <Circle className="h-6 w-6" />}
                                  </div>
                                  <span className={cn(
                                    "font-semibold transition-all duration-300",
                                    m.completed ? "text-emerald-200 line-through opacity-40 translate-x-2" : "text-slate-200"
                                  )}>
                                    {m.label}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}

                      {activeTab === "architecture" && (
                        <div className="space-y-8">
                          <div className="flex items-center justify-between px-1">
                            <h3 className="text-lg font-bold text-white flex items-center gap-3">
                              <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400">
                                <FileCode className="h-5 w-5" />
                              </div>
                              Stack & Infrastructure
                            </h3>
                            <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest bg-slate-800/50 px-2 py-0.5 rounded">Technical</span>
                          </div>
                          <div className="relative group">
                            <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 rounded-3xl blur opacity-0 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
                            <textarea 
                              value={editArch}
                              onChange={(e) => setEditArch(e.target.value)}
                              placeholder="Define the technical ecosystem..."
                              rows={12}
                              className="relative w-full bg-slate-950/60 border border-slate-800 rounded-3xl px-8 py-8 text-indigo-200 focus:outline-none focus:border-indigo-500/50 transition-all resize-none leading-relaxed font-mono text-sm shadow-2xl"
                            />
                          </div>
                        </div>
                      )}

                      {activeTab === "workflow" && (
                        <div className="space-y-8">
                          <div className="flex items-center justify-between px-1">
                            <h3 className="text-lg font-bold text-white flex items-center gap-3">
                              <div className="p-2 rounded-xl bg-purple-500/10 text-purple-400">
                                <WorkflowIcon className="h-5 w-5" />
                              </div>
                              Operational Workflow
                            </h3>
                            <button onClick={addWorkflowStep} className="px-4 py-1.5 rounded-full bg-indigo-600/10 text-indigo-400 text-[10px] font-black uppercase tracking-widest hover:bg-indigo-600 hover:text-white transition-all">
                              + New Stage
                            </button>
                          </div>
                          <div className="space-y-4">
                            {editWorkflow.map((step, idx) => (
                              <div key={idx} className="flex items-center gap-5 p-5 bg-slate-950/40 border border-slate-800 rounded-2xl group hover:border-indigo-500/30 transition-all">
                                <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-slate-800 to-slate-900 text-indigo-400 flex items-center justify-center font-black text-xs shadow-lg border border-slate-700">
                                  {String(idx + 1).padStart(2, '0')}
                                </div>
                                <input 
                                  value={step}
                                  onChange={(e) => {
                                    const updated = [...editWorkflow];
                                    updated[idx] = e.target.value;
                                    setEditWorkflow(updated);
                                  }}
                                  className="flex-1 bg-transparent border-none focus:outline-none text-slate-100 font-bold tracking-tight"
                                />
                                <button 
                                  onClick={() => setEditWorkflow(editWorkflow.filter((_, i) => i !== idx))}
                                  className="opacity-0 group-hover:opacity-100 p-2 text-rose-500 hover:bg-rose-500/10 rounded-xl transition-all"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {activeTab === "design" && (
                        <div className="space-y-8">
                          <div className="flex items-center justify-between px-1">
                            <h3 className="text-lg font-bold text-white flex items-center gap-3">
                              <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400">
                                <Palette className="h-5 w-5" />
                              </div>
                              Design Identity & Assets
                            </h3>
                            <button onClick={addDesignTemplate} className="px-4 py-1.5 rounded-full bg-indigo-600/10 text-indigo-400 text-[10px] font-black uppercase tracking-widest hover:bg-indigo-600 hover:text-white transition-all">
                              + New Asset
                            </button>
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            {editDesigns.map((design, idx) => (
                              <div key={idx} className="p-6 bg-slate-950/40 border border-slate-800 rounded-3xl space-y-4 group hover:border-emerald-500/30 transition-all shadow-xl">
                                <div className="flex items-center justify-between">
                                  <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
                                    <ImageIcon className="h-5 w-5 text-emerald-500" />
                                  </div>
                                  <button 
                                    onClick={() => setEditDesigns(editDesigns.filter((_, i) => i !== idx))}
                                    className="opacity-0 group-hover:opacity-100 p-2 text-rose-500 hover:bg-rose-500/10 rounded-xl transition-all"
                                  >
                                    <X className="h-4 w-4" />
                                  </button>
                                </div>
                                <div className="space-y-1">
                                  <input 
                                    value={design.name}
                                    onChange={(e) => {
                                      const updated = [...editDesigns];
                                      updated[idx].name = e.target.value;
                                      setEditDesigns(updated);
                                    }}
                                    className="w-full bg-transparent border-none focus:outline-none text-white font-black text-sm uppercase tracking-wider"
                                    placeholder="ASSET LABEL"
                                  />
                                  <div className="flex items-center gap-2 text-xs text-indigo-400 font-bold bg-indigo-500/5 p-2 rounded-lg border border-indigo-500/10">
                                    <LinkIcon className="h-3.5 w-3.5" />
                                    <input 
                                      value={design.url}
                                      onChange={(e) => {
                                        const updated = [...editDesigns];
                                        updated[idx].url = e.target.value;
                                        setEditDesigns(updated);
                                      }}
                                      className="flex-1 bg-transparent border-none focus:outline-none text-indigo-400 placeholder:text-indigo-900"
                                      placeholder="https://figma.com/..."
                                    />
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Save Button */}
                <div className="px-10 py-8 border-t border-slate-800/80 flex justify-end bg-slate-950/50 backdrop-blur-md">
                  <button 
                    onClick={handleSaveDetails}
                    className="group relative flex items-center gap-3 px-10 py-4 rounded-2xl bg-indigo-600 text-white font-black text-sm uppercase tracking-widest hover:bg-indigo-500 transition-all shadow-2xl shadow-indigo-600/30 active:scale-95 overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                    <Save className="h-5 w-5 group-hover:scale-110 transition-transform" />
                    Synchronize Project Assets
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      
      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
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
