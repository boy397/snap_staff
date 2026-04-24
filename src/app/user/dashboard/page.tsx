"use client";

import api from "@/services/api";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import ChatView from "@/components/user/ChatView";
import DashboardView from "@/components/user/DashboardView";
import EmailView from "@/components/user/EmailView";
import ProjectsView from "@/components/user/ProjectsView";
import UserSidebar from "@/components/user/UserSidebar";

import { ChatMessage, Community, Project } from "@/components/user/types";

const MOTIVATIONAL_QUOTES = [
  "The only way to do great work is to love what you do.",
  "Believe you can and you're halfway there.",
  "Push yourself, because no one else is going to do it for you.",
  "Dream bigger. Do bigger.",
];

const UserDashboard = () => {
  const router = useRouter();

  const [userType, setUserType] = useState<string | null>(null);
  const [userName, setUserName] = useState<string | null>(null);

  const [activeView, setActiveView] = useState<
    "dashboard" | "email" | "projects" | "chat"
  >("dashboard");

  const [activeChatId, setActiveChatIdState] = useState<string>("global");

  const [communities, setCommunities] = useState<Community[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [loadingProjects, setLoadingProjects] = useState(false);

  const [quote, setQuote] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [chatInput, setChatInput] = useState("");
  const [loadingChat, setLoadingChat] = useState(false);

  const [replyingTo, setReplyingTo] = useState<ChatMessage | null>(null);
  const [editingMessage, setEditingMessage] = useState<ChatMessage | null>(
    null,
  );

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const getMessageById = (id: string) => messages.find((m) => m._id === id);

  /* ================= AUTH ================= */

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/");
      return;
    }

    const type = localStorage.getItem("userType");
    const name = localStorage.getItem("userName");

    if (type !== "user") {
      router.push("/admin/dashboard");
      return;
    }

    setUserType(type);
    setUserName(name);

    setQuote(
      MOTIVATIONAL_QUOTES[
        Math.floor(Math.random() * MOTIVATIONAL_QUOTES.length)
      ],
    );

    fetchCommunities(token);
    fetchProjects(token);
  }, []);

  /* ================= FETCH DATA ================= */

  const fetchProjects = async (token: string | null) => {
    // Skip real fetch if in dev mode
    if (token === "dev-token") {
      setProjects([
        {
          _id: "p1",
          name: "Project Phoenix",
          description: "A major overhaul of the legacy system.",
          status: "active",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          members: [],
        },
        {
          _id: "p2",
          name: "Starlight Initiative",
          description: "New customer outreach program.",
          status: "pending",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          members: [],
        },
      ]);
      return;
    }

    setLoadingProjects(true);
    try {
      const res = await api.get("/api/project/user/my", {
        headers: { auth: token },
      });
      setProjects(res.data);
    } catch (err) {
      console.warn("Projects fetch failed, using mock data.");
      // Fallback to mock data for development
      setProjects([
        {
          _id: "p1",
          name: "Project Phoenix",
          description: "A major overhaul of the legacy system.",
          status: "active",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          members: [],
        },
        {
          _id: "p2",
          name: "Starlight Initiative",
          description: "New customer outreach program.",
          status: "pending",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          members: [],
        },
      ]);
    } finally {
      setLoadingProjects(false);
    }
  };

  const fetchCommunities = async (token: string | null) => {
    // Skip real fetch if in dev mode
    if (token === "dev-token") {
      setCommunities([
        {
          _id: "c1",
          name: "General",
          description: "Global discussion channel",
          members: [],
          type: "public",
        },
        {
          _id: "c2",
          name: "Frontend Devs",
          description: "Sharing UI tips and tricks",
          members: [],
          type: "private",
        },
      ]);
      return;
    }

    try {
      const res = await api.get("/api/community/all", {
        headers: { auth: token },
      });
      setCommunities(res.data);
    } catch (err) {
      console.warn("Communities fetch failed, using mock data.");
      // Fallback to mock data for development
      setCommunities([
        {
          _id: "c1",
          name: "General",
          description: "Global discussion channel",
          members: [],
          type: "public",
        },
        {
          _id: "c2",
          name: "Frontend Devs",
          description: "Sharing UI tips and tricks",
          members: [],
          type: "private",
        },
      ]);
    }
  };

  /* ================= FETCH MESSAGES ================= */

  const fetchMessages = async () => {
    const token = localStorage.getItem("token");
    if (!token) return;

    // Skip real fetch if in dev mode
    if (token === "dev-token") {
      if (messages.length === 0) {
        setMessages([
          {
            _id: "m1",
            message: "Welcome to the dev chat!",
            sender: { name: "System", type: "admin" },
            replies: [],
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            __v: 0,
          },
        ]);
      }
      return;
    }

    try {

      const url =
        activeChatId === "global" ? "/api/gcm/all" : (
          `/api/community/message/all/${activeChatId}`
        );

      const response = await api.get(url, {
        headers: { auth: token },
      });

      const fetchedMessages: ChatMessage[] =
        Array.isArray(response.data) ?
          response.data
        : response.data?.data || response.data?.messages || [];

      setMessages((prev) => {
        const pending = prev.filter((m) => m.status === "sending");

        const processedFetched = fetchedMessages.map((newMsg) => {
          let existing = prev.find((m) => m._id === newMsg._id);

          if (!existing && pending.length > 0) {
            const matchIndex = pending.findIndex(
              (p) => p.message === newMsg.message,
            );

            if (matchIndex !== -1) {
              existing = pending[matchIndex];
              pending.splice(matchIndex, 1);
            }
          }

          if (existing && existing.localId) {
            return { ...newMsg, localId: existing.localId };
          }

          return newMsg;
        });

        const combined = [...processedFetched, ...pending];

        // 🔥 DEDUPE BY _id
        const uniqueMap = new Map<string, ChatMessage>();

        combined.forEach((msg) => {
          uniqueMap.set(msg._id, msg);
        });

        const uniqueMessages = Array.from(uniqueMap.values());

        return uniqueMessages.sort(
          (a, b) =>
            new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
        );
      });
    } catch (error) {
      console.warn("Failed to fetch messages, using mock data.");
      // Fallback to mock messages for development
      setMessages([
        {
          _id: "m1",
          message: "Welcome to the dev chat!",
          sender: { name: "System", type: "admin" },
          replies: [],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          __v: 0,
        },
      ]);
    }
  };

  /* ================= POLLING ================= */

  useEffect(() => {
    if (activeView !== "chat") return;

    setLoadingChat(true);
    fetchMessages().finally(() => setLoadingChat(false));

    const interval = setInterval(() => {
      const token = localStorage.getItem("token");
      if (token) {
        fetchMessages();
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [activeView, activeChatId]);

  /* ================= SEND MESSAGE ================= */

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const token = localStorage.getItem("token");
    if (!token) return;

    const messageText = chatInput;
    const replyContext = replyingTo;
    const isEditing = !!editingMessage;
    const editingId = editingMessage?._id;

    setChatInput("");
    setReplyingTo(null);
    setEditingMessage(null);

    let tempId = "";

    if (!isEditing) {
      tempId = `temp-${Date.now()}`;

      const tempMsg: ChatMessage = {
        _id: tempId,
        localId: tempId,
        message: messageText,
        sender: {
          name: userName || "User",
          type: userType || "user",
        },
        replyTo: replyContext ? replyContext._id : null,
        replies: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        __v: 0,
        status: "sending",
      };

      setMessages((prev) => [...prev, tempMsg]);
    } else {
      setMessages((prev) =>
        prev.map((msg) =>
          msg._id === editingId ?
            { ...msg, message: messageText, status: "sending" }
          : msg,
        ),
      );
    }

    try {
      if (activeChatId === "global") {
        if (isEditing) {
          await api.put(
            `/api/gcm/${editingId}`,
            { message: messageText },
            { headers: { auth: token } },
          );
        } else if (replyContext) {
          await api.post(
            `/api/gcm/${replyContext._id}/reply`,
            { message: messageText },
            { headers: { auth: token } },
          );
        } else {
          await api.post(
            "/api/gcm/post",
            { message: messageText },
            { headers: { auth: token } },
          );
        }
      } else {
        if (isEditing) {
          await api.put(
            `/api/community/message/update/${editingId}`,
            { message: messageText },
            { headers: { auth: token } },
          );
        } else if (replyContext) {
          await api.post(
            `/api/community/message/reply`,
            {
              communityId: activeChatId,
              message: messageText,
              replyToId: replyContext._id,
            },
            { headers: { auth: token } },
          );
        } else {
          await api.post(
            `/api/community/message/post`,
            {
              communityId: activeChatId,
              message: messageText,
            },
            { headers: { auth: token } },
          );
        }
      }

      await fetchMessages();
    } catch (error) {
      console.error("Failed to send message", error);

      if (!isEditing) {
        setMessages((prev) => prev.filter((m) => m._id !== tempId));
      } else {
        await fetchMessages();
      }
    }
  };

  const handleDeleteMessage = async (id: string) => {
    const token = localStorage.getItem("token");
    if (!token) return;

    setMessages((prev) => prev.filter((m) => m._id !== id));

    try {
      if (activeChatId === "global") {
        await api.delete(`/api/gcm/${id}`, {
          headers: { auth: token },
        });
      } else {
        await api.delete(`/api/community/message/delete/${id}`, {
          headers: { auth: token },
        });
      }

      await fetchMessages();
    } catch (error) {
      console.error("Failed to delete message", error);
      await fetchMessages();
    }
  };
  const [projectStatusFilter, setProjectStatusFilter] = useState<
    "active" | "pending" | "completed"
  >("active");
  const handleLogout = () => {
    localStorage.clear();
    router.push("/");
  };

  if (!userType) return null;

  return (
    <div className="flex h-screen w-full overflow-hidden bg-gray-50">
      <UserSidebar
        activeView={activeView}
        activeChatId={activeChatId}
        setActiveView={setActiveView}
        setActiveChatId={(id) => {
          setActiveChatIdState(id);
          setMessages([]);
          setReplyingTo(null);
          setEditingMessage(null);
        }}
        communities={communities}
        userName={userName}
        userType={userType}
        handleLogout={handleLogout}
      />

      <main className="ml-72 flex flex-1 flex-col overflow-hidden">
        {activeView === "chat" ?
          <div className="flex flex-1 flex-col overflow-hidden p-6">
            <ChatView
              activeChatId={activeChatId}
              communities={communities}
              messages={messages}
              loadingChat={loadingChat}
              userName={userName}
              replyingTo={replyingTo}
              editingMessage={editingMessage}
              chatInput={chatInput}
              setChatInput={setChatInput}
              setReplyingTo={setReplyingTo}
              setEditingMessage={setEditingMessage}
              handleSendMessage={handleSendMessage}
              handleDeleteMessage={handleDeleteMessage}
              getMessageById={getMessageById}
              messagesEndRef={messagesEndRef}
            />
          </div>
        : <div className="flex-1 overflow-y-auto p-8">
            {activeView === "dashboard" && (
              <DashboardView
                userName={userName}
                userType={userType}
                projectsLength={projects.length}
                quote={quote}
                handleLogout={handleLogout}
              />
            )}

            {activeView === "projects" && (
              <ProjectsView
                projects={projects}
                loadingProjects={loadingProjects}
                projectStatusFilter={projectStatusFilter}
                setProjectStatusFilter={setProjectStatusFilter}
                getRandomColor={(id) => {
                  const colors = [
                    "border border-emerald-200 bg-emerald-50",
                    "border border-blue-200 bg-blue-50",
                    "border border-yellow-200 bg-yellow-50",
                    "border border-purple-200 bg-purple-50",
                    "border border-pink-200 bg-pink-50",
                  ];

                  return colors[
                    id
                      .split("")
                      .reduce((acc, char) => acc + char.charCodeAt(0), 0) %
                      colors.length
                  ];
                }}
              />
            )}

            {activeView === "email" && (
              <EmailView
                emailDomain="com"
                setEmailDomain={() => {}}
              />
            )}
          </div>
        }
      </main>
    </div>
  );
};
export default UserDashboard;
