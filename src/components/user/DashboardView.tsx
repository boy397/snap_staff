"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { FolderKanban, Sparkles, User } from "lucide-react";

interface DashboardViewProps {
  userName: string | null;
  userType: string | null;
  projectsLength: number;
  quote: string;
  handleLogout: () => void;
}

const DashboardView = ({
  userName,
  userType,
  projectsLength,
  quote,
  handleLogout,
}: DashboardViewProps) => {
  return (
    <div className="mx-auto w-full max-w-6xl space-y-10 px-6 py-8">
      {/* HERO SECTION */}
      <div className="relative overflow-hidden rounded-3xl bg-linear-to-r from-indigo-600 via-blue-600 to-cyan-500 p-8 text-white shadow-xl">
        <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
        <div className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />

        <div className="relative z-10 space-y-4">
          <div className="flex items-center gap-2 text-sm tracking-widest text-white/80 uppercase">
            <Sparkles className="h-4 w-4" />
            Dashboard Overview
          </div>

          <h1 className="text-4xl font-bold">
            Welcome back, <span className="text-yellow-300">{userName}</span>
          </h1>

          <p className="max-w-2xl text-lg text-white/90 italic">“{quote}”</p>
        </div>
      </div>

      {/* STATS GRID */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Projects Card */}
        <Card className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Projects Assigned</p>
              <h2 className="mt-2 text-4xl font-bold text-gray-900">
                {projectsLength}
              </h2>
            </div>

            <div className="rounded-2xl bg-indigo-100 p-4 text-indigo-600">
              <FolderKanban className="h-8 w-8" />
            </div>
          </div>
        </Card>

        {/* Profile Card */}
        <Card className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:shadow-lg">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-800">My Profile</h3>
            <User className="h-5 w-5 text-gray-400" />
          </div>

          <div className="mt-6 space-y-4 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-500">Full Name</span>
              <span className="font-medium text-gray-900">{userName}</span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-500">Account Type</span>
              <span className="rounded-lg bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-700 capitalize">
                {userType}
              </span>
            </div>
          </div>

          <div className="mt-6">
            <Button
              onClick={handleLogout}
              variant="destructive"
              className="w-full rounded-xl">
              Log Out
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};
export default DashboardView;
