"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  CheckCheck,
  Globe,
  MessageSquare,
  Pencil,
  Reply,
  Send,
  Trash2,
} from "lucide-react";
import * as React from "react";

import { cn } from "@/lib/utils";
import { ChatMessage, Community } from "./types";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";

import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
} from "@/components/ui/context-menu";

interface ChatViewProps {
  activeChatId: string;
  communities: Community[];
  messages: ChatMessage[];
  loadingChat: boolean;
  userName: string | null;
  replyingTo: ChatMessage | null;
  editingMessage: ChatMessage | null;
  chatInput: string;
  setChatInput: (val: string) => void;
  setReplyingTo: (val: ChatMessage | null) => void;
  setEditingMessage: (val: ChatMessage | null) => void;
  handleSendMessage: (e: React.FormEvent) => void;
  handleDeleteMessage: (id: string) => void;
  getMessageById: (id: string) => ChatMessage | undefined;
  messagesEndRef: React.RefObject<HTMLDivElement | null>;
}

/* ========================= */
/* 🔥 Chat Bubble Component  */
/* ========================= */

const ChatBubble = React.memo(
  ({
    msg,
    isMe,
    activeChatId,
    replyMsg,
    onReply,
    onEdit,
    onDelete,
  }: {
    msg: ChatMessage;
    isMe: boolean;
    activeChatId: string;
    replyMsg: ChatMessage | null;
    onReply: (msg: ChatMessage) => void;
    onEdit: (msg: ChatMessage) => void;
    onDelete: (id: string) => void;
  }) => {
    return (
      <ContextMenu>
        <ContextMenuTrigger>
          <motion.div
            layout
            initial={{ opacity: 0, scale: 0.95, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className={cn(
              "mb-5 flex max-w-[75%] flex-col",
              isMe ? "ml-auto items-end" : "mr-auto items-start",
            )}>
            {replyMsg && (
              <div className="bg-muted text-muted-foreground mb-1 max-w-xs truncate rounded-md px-2 py-1 text-xs">
                Reply to {replyMsg.sender.name}: {replyMsg.message}
              </div>
            )}

            <div className="flex items-end space-x-2">
              <div
                className={cn(
                  "rounded-2xl px-4 py-3 text-sm shadow-md",
                  isMe ?
                    activeChatId === "global" ?
                      "rounded-br-none bg-blue-600 text-white"
                    : "rounded-br-none bg-emerald-600 text-white"
                  : "rounded-bl-none border bg-white text-gray-800",
                )}>
                {msg.message}

                <div
                  className={cn(
                    "mt-1 text-[10px]",
                    isMe ? "text-white/70" : "text-muted-foreground",
                  )}>
                  {new Date(msg.createdAt).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </div>
              </div>

              {isMe && (
                <div className="mb-1">
                  {msg.status === "sending" ?
                    <Check className="h-4 w-4 text-gray-400" />
                  : <CheckCheck className="h-4 w-4 text-blue-600" />}
                </div>
              )}
            </div>
          </motion.div>
        </ContextMenuTrigger>

        <ContextMenuContent className="w-40">
          <ContextMenuItem onClick={() => onReply(msg)}>
            <Reply className="mr-2 h-4 w-4" />
            Reply
          </ContextMenuItem>

          {isMe && (
            <>
              <ContextMenuItem onClick={() => onEdit(msg)}>
                <Pencil className="mr-2 h-4 w-4" />
                Edit
              </ContextMenuItem>

              <ContextMenuItem
                onClick={() => onDelete(msg._id)}
                className="text-destructive focus:text-destructive">
                <Trash2 className="mr-2 h-4 w-4" />
                Delete
              </ContextMenuItem>
            </>
          )}
        </ContextMenuContent>
      </ContextMenu>
    );
  },
);

ChatBubble.displayName = "ChatBubble";

/* ========================= */
/* 🔥 Chat Input Component   */
/* ========================= */

const ChatInput = React.memo(
  ({
    chatInput,
    setChatInput,
    replyingTo,
    editingMessage,
    setReplyingTo,
    setEditingMessage,
    handleSendMessage,
  }: any) => {
    return (
      <div className="bg-background p-5">
        {(replyingTo || editingMessage) && (
          <div className="mb-3 flex items-center justify-between rounded-md bg-gray-100 p-2 text-sm">
            <span className="text-gray-600">
              {replyingTo ?
                <>
                  Replying to <strong>{replyingTo.sender.name}</strong>
                </>
              : <>Editing message</>}
            </span>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setReplyingTo(null);
                setEditingMessage(null);
                setChatInput("");
              }}
              className="h-6 px-2 text-gray-500 hover:text-gray-700">
              Cancel
            </Button>
          </div>
        )}

        <form
          onSubmit={handleSendMessage}
          className="flex gap-3">
          <Input
            value={chatInput}
            onChange={(e) => setChatInput(e.target.value)}
            placeholder={
              editingMessage ? "Update your message..." : "Type your message..."
            }
            className="flex-1 rounded-full px-5"
          />
          <Button
            type="submit"
            disabled={!chatInput.trim()}
            size="icon">
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </div>
    );
  },
);

ChatInput.displayName = "ChatInput";

/* ========================= */
/* 🔥 Main ChatView          */
/* ========================= */

export const ChatView = ({
  activeChatId,
  communities,
  messages,
  userName,
  replyingTo,
  editingMessage,
  chatInput,
  setChatInput,
  setReplyingTo,
  setEditingMessage,
  handleSendMessage,
  handleDeleteMessage,
  getMessageById,
  messagesEndRef,
}: ChatViewProps) => {
  const handleReply = React.useCallback(
    (msg: ChatMessage) => {
      setReplyingTo(msg);
      setEditingMessage(null);
    },
    [setReplyingTo, setEditingMessage],
  );

  const handleEdit = React.useCallback(
    (msg: ChatMessage) => {
      setEditingMessage(msg);
      setChatInput(msg.message);
      setReplyingTo(null);
    },
    [setEditingMessage, setChatInput, setReplyingTo],
  );

  const handleDelete = React.useCallback(
    (id: string) => {
      handleDeleteMessage(id);
    },
    [handleDeleteMessage],
  );

  return (
    <Card className="flex h-full flex-col overflow-hidden rounded-xl shadow-md">
      {/* HEADER */}
      <div
        className={cn(
          "-mx-4 -mt-4 rounded-t-xl px-9 py-5 text-white",
          activeChatId === "global" ?
            "bg-linear-to-r from-indigo-600 to-blue-600"
          : "bg-linear-to-r from-emerald-600 to-teal-500",
        )}>
        <div className="flex items-center gap-3">
          <div className="rounded-md bg-white/20 p-1.5">
            {activeChatId === "global" ?
              <Globe className="h-4 w-4" />
            : <MessageSquare className="h-4 w-4" />}
          </div>

          <h2 className="text-sm font-semibold">
            {activeChatId === "global" ?
              "Global Community"
            : communities.find((c) => c._id === activeChatId)?.name ||
              "Community Chat"
            }
          </h2>
        </div>
      </div>

      {/* MESSAGES */}
      <div className="flex-1 overflow-hidden bg-gray-50">
        <ScrollArea className="h-full px-4 py-4">
          <AnimatePresence initial={false}>
            {messages.map((msg) => {
              const isMe = msg.sender.name === userName;
              const replyMsg =
                msg.replyTo ? getMessageById(msg.replyTo) || null : null;

              return (
                <ChatBubble
                  key={msg.localId || msg._id}
                  msg={msg}
                  isMe={isMe}
                  activeChatId={activeChatId}
                  replyMsg={replyMsg}
                  onReply={handleReply}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                />
              );
            })}
          </AnimatePresence>

          <div ref={messagesEndRef} />
        </ScrollArea>
      </div>

      {/* INPUT */}
      <div className="border-t bg-white px-4 py-3">
        <ChatInput
          chatInput={chatInput}
          setChatInput={setChatInput}
          replyingTo={replyingTo}
          editingMessage={editingMessage}
          setReplyingTo={setReplyingTo}
          setEditingMessage={setEditingMessage}
          handleSendMessage={handleSendMessage}
        />
      </div>
    </Card>
  );
};
export default ChatView;
