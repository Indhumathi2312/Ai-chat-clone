"use client";

import React, { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import {
  CHATS_STORAGE_KEY,
  INITIAL_CHATS,
  INITIAL_PROJECTS,
  type ChatConversation,
  type ChatMessageItem,
  type ProjectWorkspace,
} from "@/data/chats";
import { type SettingsTabId } from "@/data/settings";
import { ChatThread } from "@/components/chat/ChatThread";
import { ChatWelcome } from "@/components/chat/ChatWelcome";
import { ConfirmModal } from "@/components/modals/ConfirmModal";
import { RenameModal } from "@/components/modals/RenameModal";
import { SearchModal } from "@/components/modals/SearchModal";
import { SettingsModal } from "@/components/modals/SettingsModal";
import { MobileHeader } from "@/components/sidebar/MobileHeader";
import { Sidebar } from "@/components/sidebar/Sidebar";

const CHATS_EVENT = "aichat-chats-change";
let cachedChatsRaw: string | null = null;
let cachedChatsValue: ChatConversation[] = INITIAL_CHATS;

function subscribeChats(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(CHATS_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CHATS_EVENT, callback);
  };
}

function getChatsSnapshot(): ChatConversation[] {
  try {
    const raw = window.localStorage.getItem(CHATS_STORAGE_KEY);
    if (raw === cachedChatsRaw) {
      return cachedChatsValue;
    }
    cachedChatsRaw = raw;
    if (raw) {
      const parsed = JSON.parse(raw) as ChatConversation[];
      if (Array.isArray(parsed) && parsed.length > 0) {
        cachedChatsValue = parsed;
        return cachedChatsValue;
      }
    }
  } catch {
    // Ignore invalid localStorage payloads
  }
  cachedChatsValue = INITIAL_CHATS;
  return cachedChatsValue;
}

function getServerChatsSnapshot(): ChatConversation[] {
  return INITIAL_CHATS;
}

export function AiChatApp() {
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(true);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const chats = useSyncExternalStore(
    subscribeChats,
    getChatsSnapshot,
    getServerChatsSnapshot
  );

  const setChats = useCallback(
    (
      updater:
        | ChatConversation[]
        | ((prev: ChatConversation[]) => ChatConversation[])
    ) => {
      const prev = getChatsSnapshot();
      const next = typeof updater === "function" ? updater(prev) : updater;
      try {
        const serialized = JSON.stringify(next);
        cachedChatsRaw = serialized;
        cachedChatsValue = next;
        window.localStorage.setItem(CHATS_STORAGE_KEY, serialized);
        window.dispatchEvent(new Event(CHATS_EVENT));
      } catch {
        // Ignore storage quota errors
      }
    },
    []
  );

  const [projects, setProjects] =
    useState<ProjectWorkspace[]>(INITIAL_PROJECTS);

  const [activeChatId, setActiveChatId] = useState<string | null>(null);
  const [inputValue, setInputValue] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [renameChatTarget, setRenameChatTarget] = useState<{
    id: string;
    title: string;
  } | null>(null);
  const [renameProjectTarget, setRenameProjectTarget] = useState<{
    name: string;
  } | null>(null);
  const [deleteChatTarget, setDeleteChatTarget] = useState<{
    id: string;
    title: string;
  } | null>(null);
  const [deleteProjectTarget, setDeleteProjectTarget] = useState<{
    name: string;
  } | null>(null);
  const [deleteMessageId, setDeleteMessageId] = useState<number | null>(null);
  const [isLogoutOpen, setIsLogoutOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [settingsTab, setSettingsTab] = useState<SettingsTabId>("account");

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 3000);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMobileOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const activeChat: ChatConversation | null =
    chats.find((c) => c.id === activeChatId) ||
    (activeChatId
      ? {
          id: activeChatId,
          title: "Project Conversation",
          messages: [
            {
              id: 1,
              type: "ai",
              content:
                "This workspace conversation is ready. How can I help you today?",
              actions: [],
            },
          ],
        }
      : null);

  const handleSend = (overrideText?: string) => {
    const text =
      typeof overrideText === "string" ? overrideText : inputValue;
    if (!text.trim()) {
      setToastMessage("Please enter a meaningful message.");
      return;
    }

    let targetChatId = activeChatId;
    if (!targetChatId) {
      const newChat: ChatConversation = {
        id: Date.now().toString(),
        title: text.slice(0, 40) + (text.length > 40 ? "..." : ""),
        messages: [],
      };
      setChats((prev) => [newChat, ...prev]);
      targetChatId = newChat.id;
      setActiveChatId(newChat.id);
    }

    const userMessage: ChatMessageItem = {
      id: Date.now(),
      type: "user",
      content: text,
      actions: ["copy", "edit"],
    };

    setChats((prev) =>
      prev.map((chat) =>
        chat.id === targetChatId
          ? { ...chat, messages: [...chat.messages, userMessage] }
          : chat
      )
    );
    setInputValue("");
    setIsThinking(true);

    setTimeout(() => {
      const aiReply: ChatMessageItem = {
        id: Date.now() + 1,
        type: "ai",
        content: `You asked for help with "${text}". This is a simulated AI response. Lorem ipsum dolor sit amet, consectetur adipiscing elit.`,
        actions: ["copy", "regenerate", "thumbs_up", "thumbs_down", "more"],
      };
      setChats((prev) =>
        prev.map((chat) =>
          chat.id === targetChatId
            ? { ...chat, messages: [...chat.messages, aiReply] }
            : chat
        )
      );
      setIsThinking(false);
    }, 2000);
  };

  const handleRegenerate = () => {
    if (!activeChatId) return;
    setIsThinking(true);
    setTimeout(() => {
      setChats((prev) =>
        prev.map((chat) => {
          if (chat.id !== activeChatId) return chat;
          const updated = [...chat.messages];
          const lastAiIdx = updated.findLastIndex((m) => m.type === "ai");
          if (lastAiIdx !== -1) {
            updated[lastAiIdx] = {
              ...updated[lastAiIdx],
              content:
                "Here is a regenerated response with refreshed clarity and additional context tailored to your request.",
            };
          }
          return { ...chat, messages: updated };
        })
      );
      setIsThinking(false);
    }, 1200);
  };

  const handleDeleteChat = (id: string) => {
    setChats((prev) => prev.filter((c) => c.id !== id));
    if (activeChatId === id) {
      setActiveChatId(null);
    }
  };

  const handleCreateProject = (name: string) => {
    setProjects((prev) => [
      ...prev,
      {
        name,
        count: "00",
        hasSubmenu: true,
        submenuItems: [],
      },
    ]);
    setToastMessage(`Project "${name}" created.`);
  };

  const handleRenameProject = (oldName: string, nextName: string) => {
    setProjects((prev) =>
      prev.map((p) => (p.name === oldName ? { ...p, name: nextName } : p))
    );
  };

  const handleDeleteProject = (name: string) => {
    setProjects((prev) => prev.filter((p) => p.name !== name));
  };

  const handleNewChat = () => {
    setActiveChatId(null);
    setInputValue("");
  };

  const handleDeleteMessage = (messageId: number) => {
    setChats((prev) =>
      prev.map((chat) =>
        chat.id === activeChatId
          ? {
              ...chat,
              messages: chat.messages.filter((m) => m.id !== messageId),
            }
          : chat
      )
    );
  };

  const handleRenameChat = (chatId: string, nextTitle: string) => {
    setChats((prev) =>
      prev.map((chat) =>
        chat.id === chatId ? { ...chat, title: nextTitle } : chat
      )
    );
  };

  const handleEditMessage = (messageId: number, nextContent: string) => {
    setChats((prev) =>
      prev.map((chat) =>
        chat.id === activeChatId
          ? {
              ...chat,
              messages: chat.messages.map((m) =>
                m.id === messageId ? { ...m, content: nextContent } : m
              ),
            }
          : chat
      )
    );
  };

  const handleSelectChat = (id: string) => {
    setActiveChatId(id);
    if (window.innerWidth < 1024) {
      setIsMobileOpen(false);
    }
  };

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar
        isExpanded={isSidebarExpanded}
        setIsExpanded={setIsSidebarExpanded}
        isMobileOpen={isMobileOpen}
        setIsMobileOpen={setIsMobileOpen}
        projects={projects}
        chats={chats}
        activeChatId={activeChatId}
        onSelectChat={handleSelectChat}
        onNewChat={handleNewChat}
        onOpenSearch={() => setIsSearchOpen(true)}
        onCreateProject={handleCreateProject}
        onRenameChat={(id, title) => setRenameChatTarget({ id, title })}
        onRenameProject={(name) => setRenameProjectTarget({ name })}
        onConfirmDeleteChat={(id, title) => setDeleteChatTarget({ id, title })}
        onConfirmDeleteProject={(name) => setDeleteProjectTarget({ name })}
        onLogout={() => setIsLogoutOpen(true)}
        onOpenSettings={(tab) => {
          setSettingsTab(tab || "account");
          setTimeout(() => setIsSettingsOpen(true), 0);
        }}
        onNotify={(msg) => setToastMessage(msg)}
      />

      <div className="flex flex-1 flex-col overflow-hidden">
        <MobileHeader onMenuClick={() => setIsMobileOpen(true)} />

        <main className="flex-1 overflow-hidden relative">
          {activeChat ? (
            <ChatThread
              key={activeChatId}
              messages={activeChat.messages}
              inputValue={inputValue}
              setInputValue={setInputValue}
              onSend={handleSend}
              isThinking={isThinking}
              onDeleteChat={() =>
                setDeleteChatTarget({
                  id: activeChat.id,
                  title: activeChat.title,
                })
              }
              onRenameChat={() =>
                setRenameChatTarget({
                  id: activeChat.id,
                  title: activeChat.title,
                })
              }
              onEditMessage={handleEditMessage}
              onDeleteMessage={(id) => setDeleteMessageId(id)}
              onRegenerate={handleRegenerate}
              onNotify={(msg) => setToastMessage(msg)}
            />
          ) : (
            <ChatWelcome
              key="prompt-box"
              inputValue={inputValue}
              setInputValue={setInputValue}
              onSend={handleSend}
            />
          )}

          {toastMessage && (
            <div className="absolute bottom-32 left-1/2 -translate-x-1/2 z-50 rounded-lg bg-gray-900 px-4 py-2 text-sm text-white shadow-xl">
              {toastMessage}
            </div>
          )}
        </main>
      </div>

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        chats={chats}
        onSelectChat={handleSelectChat}
      />

      <RenameModal
        isOpen={!!renameChatTarget}
        onClose={() => setRenameChatTarget(null)}
        title="Rename chat"
        placeholder="Enter chat title"
        currentValue={renameChatTarget?.title || ""}
        onRename={(nextTitle) => {
          if (renameChatTarget) {
            handleRenameChat(renameChatTarget.id, nextTitle);
          }
        }}
      />

      <RenameModal
        isOpen={!!renameProjectTarget}
        onClose={() => setRenameProjectTarget(null)}
        title="Rename project"
        placeholder="Enter project name"
        currentValue={renameProjectTarget?.name || ""}
        onRename={(nextName) => {
          if (renameProjectTarget) {
            handleRenameProject(renameProjectTarget.name, nextName);
          }
        }}
      />

      <ConfirmModal
        isOpen={!!deleteChatTarget}
        onClose={() => setDeleteChatTarget(null)}
        title="Delete Chat?"
        description={`Are you sure you want to delete "${
          deleteChatTarget?.title || ""
        }"? This action cannot be undone.`}
        confirmLabel="Delete"
        tone="danger"
        onConfirm={() => {
          if (deleteChatTarget) {
            handleDeleteChat(deleteChatTarget.id);
          }
        }}
      />

      <ConfirmModal
        isOpen={!!deleteProjectTarget}
        onClose={() => setDeleteProjectTarget(null)}
        title="Delete project?"
        description={`This action will result in the removal of "${
          deleteProjectTarget?.name || ""
        }" and all its contents. This action cannot be undone.`}
        confirmLabel="Delete"
        tone="danger"
        onConfirm={() => {
          if (deleteProjectTarget) {
            handleDeleteProject(deleteProjectTarget.name);
          }
        }}
      />

      <ConfirmModal
        isOpen={deleteMessageId !== null}
        onClose={() => setDeleteMessageId(null)}
        title="Delete Message?"
        description="Are you sure you want to delete this message? This action cannot be undone."
        confirmLabel="Delete"
        tone="danger"
        onConfirm={() => {
          if (deleteMessageId !== null) {
            handleDeleteMessage(deleteMessageId);
          }
        }}
      />

      <ConfirmModal
        isOpen={isLogoutOpen}
        onClose={() => setIsLogoutOpen(false)}
        title="Sign out?"
        description="Are you sure you want to sign out of your account on this device?"
        confirmLabel="Sign out"
        tone="primary"
        onConfirm={() => {
          setToastMessage("Signed out.");
        }}
      />

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        initialTab={settingsTab}
        onLogout={() => setIsLogoutOpen(true)}
        onNotify={(msg) => setToastMessage(msg)}
      />
    </div>
  );
}
