"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import AdminSidebar from "@/components/admin/AdminSidebar";
import DevelopmentView from "@/components/admin/DevelopmentView";
import BusinessView from "@/components/admin/BusinessView";
import ClientView from "@/components/admin/ClientView";
import AddUserView from "@/components/admin/AddUserView";

const AdminDashboard = () => {
  const router = useRouter();

  const [userType, setUserType] = useState<string | null>(null);
  const [userName, setUserName] = useState<string | null>(null);
  const [activeView, setActiveView] = useState<"development" | "business" | "client" | "add-user">("development");

  useEffect(() => {
    const token = localStorage.getItem("token");
    const type = localStorage.getItem("userType");
    const name = localStorage.getItem("userName");

    if (!token) {
      router.push("/");
    } else if (type !== "admin") {
      router.push("/user/dashboard");
    } else {
      setUserType(type);
      if (name) setUserName(name);
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userType");
    localStorage.removeItem("userName");
    router.push("/");
  };

  if (userType === null) return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center">
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
        className="h-12 w-12 border-4 border-indigo-500 border-t-transparent rounded-full"
      />
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 selection:bg-indigo-500/30">
      {/* Sidebar */}
      <AdminSidebar 
        activeView={activeView} 
        setActiveView={setActiveView} 
        userName={userName} 
        handleLogout={handleLogout} 
      />

      {/* Main Content Area */}
      <main className="ml-72 min-h-screen flex flex-col">
        {/* Top Gradient Background - adds texture and depth */}
        <div className="fixed top-0 right-0 w-[calc(100%-18rem)] h-[500px] pointer-events-none z-0">
          <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-indigo-600/10 blur-[120px] rounded-full" />
          <div className="absolute bottom-0 left-[10%] w-[400px] h-[400px] bg-purple-600/5 blur-[100px] rounded-full" />
        </div>

        <div className="relative z-10 flex-1 p-8 lg:p-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeView}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
            >
              {activeView === "development" && <DevelopmentView />}
              {activeView === "business" && <BusinessView />}
              {activeView === "client" && <ClientView />}
              {activeView === "add-user" && <AddUserView />}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;