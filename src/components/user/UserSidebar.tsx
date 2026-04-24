"use client";

import {
  ChevronDown,
  FolderKanban,
  Globe,
  LayoutDashboard,
  LogOut,
  Mail,
  MessageSquare,
} from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { Community } from "./types";

interface UserSidebarProps {
  activeView: "dashboard" | "email" | "projects" | "chat";
  activeChatId: string;
  setActiveView: (view: "dashboard" | "email" | "projects" | "chat") => void;
  setActiveChatId: (id: string) => void;
  communities: Community[];
  userName: string | null;
  userType: string | null;
  handleLogout: () => void;
}

const UserSidebar = ({
  activeView,
  activeChatId,
  setActiveView,
  setActiveChatId,
  communities,
  userName,
  userType,
  handleLogout,
}: UserSidebarProps) => {
  const [isExpanded, setIsExpanded] = useState(true);

  const handleChatSelect = (id: string) => {
    setActiveView("chat");
    setActiveChatId(id);
  };

  const navItem = (
    label: string,
    icon: React.ReactNode,
    isActive: boolean,
    onClick: () => void,
  ) => (
    <Button
      variant="ghost"
      onClick={onClick}
      className={cn(
        "group relative w-full justify-start rounded-xl px-4 py-2 text-slate-300 transition-all duration-200 hover:bg-slate-800 hover:text-white",
        isActive && "bg-slate-800 text-white",
      )}>
      {isActive && (
        <span className="absolute top-1/2 left-0 h-6 w-1 -translate-y-1/2 rounded-r bg-indigo-500" />
      )}
      <span className="mr-3">{icon}</span>
      {label}
    </Button>
  );

  return (
    <aside className="fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-slate-800 bg-linear-to-b from-slate-950 via-slate-900 to-slate-950 shadow-xl">
      {/* Logo */}
      <div className="flex h-16 items-center border-b border-slate-800 px-6">
        <span className="bg-linear-to-r from-indigo-400 to-cyan-400 bg-clip-text text-xl font-bold text-transparent">
          Technorapide
        </span>
      </div>

      <nav className="flex-1 space-y-2 overflow-y-auto p-4">
        {navItem(
          "Dashboard",
          <LayoutDashboard className="h-5 w-5" />,
          activeView === "dashboard",
          () => setActiveView("dashboard"),
        )}

        {navItem(
          "My Projects",
          <FolderKanban className="h-5 w-5" />,
          activeView === "projects",
          () => setActiveView("projects"),
        )}

        {navItem(
          "Email",
          <Mail className="h-5 w-5" />,
          activeView === "email",
          () => setActiveView("email"),
        )}

        <Separator className="my-4 bg-slate-800" />

        {/* COMMUNITY HEADER */}
        <div className="flex items-center justify-between px-3">
          <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
            Community
          </p>

          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-slate-400 transition hover:text-white">
            <ChevronDown
              className={cn(
                "h-4 w-4 transition-transform duration-200",
                !isExpanded && "-rotate-90",
              )}
            />
          </button>
        </div>

        {/* COMMUNITY LIST */}
        <div
          className={cn(
            "overflow-hidden transition-all duration-300",
            isExpanded ? "mt-2 max-h-96 space-y-1" : "max-h-0",
          )}>
          {navItem(
            "Global Chat",
            <Globe className="h-5 w-5" />,
            activeView === "chat" && activeChatId === "global",
            () => handleChatSelect("global"),
          )}

          {communities.map((community) => (
            <Button
              key={community._id} // ✅ FIXED HERE
              variant="ghost"
              onClick={() => handleChatSelect(community._id)}
              className={cn(
                "group relative w-full justify-start rounded-xl px-4 py-2 text-slate-300 transition-all duration-200 hover:bg-slate-800 hover:text-white",
                activeView === "chat" &&
                  activeChatId === community._id &&
                  "bg-slate-800 text-white",
              )}>
              {activeView === "chat" && activeChatId === community._id && (
                <span className="absolute top-1/2 left-0 h-6 w-1 -translate-y-1/2 rounded-r bg-indigo-500" />
              )}

              <span className="mr-3">
                <MessageSquare className="h-5 w-5" />
              </span>
              {community.name}
            </Button>
          ))}
        </div>
      </nav>

      {/* USER SECTION */}
      <div className="border-t border-slate-800 p-4">
        <div className="mb-4 flex items-center space-x-3 rounded-xl bg-slate-800/50 p-3">
          <Avatar>
            <AvatarFallback className="bg-indigo-600 text-white">
              {userName?.charAt(0).toUpperCase() || "U"}
            </AvatarFallback>
          </Avatar>

          <div>
            <p className="text-sm font-medium text-white">
              {userName || "User"}
            </p>
            <p className="text-xs text-slate-400 capitalize">{userType}</p>
          </div>
        </div>

        <Button
          onClick={handleLogout}
          className="w-full rounded-xl bg-red-600 text-white hover:bg-red-700">
          <LogOut className="mr-2 h-4 w-4" />
          Log Out
        </Button>
      </div>
    </aside>
  );
};

export default UserSidebar;
