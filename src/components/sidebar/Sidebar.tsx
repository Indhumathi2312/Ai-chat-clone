"use client";

import React, { useState } from "react";
import { type ChatConversation, type ProjectWorkspace } from "@/data/chats";
import { type SettingsTabId } from "@/data/settings";
import { useTheme } from "@/components/providers/ThemeProvider";
import { CreateProjectModal } from "@/components/modals/CreateProjectModal";
import { cn } from "@/lib/utils";
import { SidebarHeader } from "./SidebarHeader";
import { SidebarProjects } from "./SidebarProjects";
import { SidebarChatHistory } from "./SidebarChatHistory";
import { SidebarUserMenu } from "./SidebarUserMenu";

interface SidebarProps {
  isExpanded: boolean;
  setIsExpanded: (expanded: boolean) => void;
  isMobileOpen: boolean;
  setIsMobileOpen: (open: boolean) => void;
  projects: ProjectWorkspace[];
  chats: ChatConversation[];
  activeChatId: string | null;
  onSelectChat: (id: string) => void;
  onNewChat: () => void;
  onOpenSearch: () => void;
  onCreateProject: (name: string) => void;
  onRenameChat: (id: string, title: string) => void;
  onRenameProject: (name: string) => void;
  onConfirmDeleteChat: (id: string, title: string) => void;
  onConfirmDeleteProject: (name: string) => void;
  onLogout: () => void;
  onOpenSettings: (tab?: SettingsTabId) => void;
  onNotify?: (message: string) => void;
}

export function Sidebar({
  isExpanded,
  setIsExpanded,
  isMobileOpen,
  setIsMobileOpen,
  projects,
  chats,
  activeChatId,
  onSelectChat,
  onNewChat,
  onOpenSearch,
  onCreateProject,
  onRenameChat,
  onRenameProject,
  onConfirmDeleteChat,
  onConfirmDeleteProject,
  onLogout,
  onOpenSettings,
  onNotify,
}: SidebarProps) {
  const { theme, setTheme } = useTheme();
  const [expandedWorkspace, setExpandedWorkspace] = useState<string | null>(
    null
  );
  const [isCreateProjectOpen, setIsCreateProjectOpen] = useState(false);

  const handleToggleWorkspace = (name: string) => {
    setExpandedWorkspace((prev) => (prev === name ? null : name));
  };

  const handleToggleSidebar = () => {
    setIsExpanded(!isExpanded);
    if (isExpanded) {
      setExpandedWorkspace(null);
    }
  };

  return (
    <>
      {isMobileOpen && (
        <div
          className="fixed inset-0 z-60 bg-black/20 backdrop-blur-sm lg:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      <aside
        className={cn(
          "bg-background-50 group/sidebar fixed inset-y-0 left-0 z-70 flex h-full flex-col justify-between border-r border-base-100 p-5 transition-all duration-300 lg:static",
          isMobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
          isExpanded ? "w-75" : "w-22"
        )}
      >
        <SidebarHeader
          isExpanded={isExpanded}
          onToggleSidebar={handleToggleSidebar}
          onNewChat={onNewChat}
          onOpenSearch={onOpenSearch}
          onCreateProject={() => setIsCreateProjectOpen(true)}
          onCloseMobile={() => setIsMobileOpen(false)}
        />

        <div className="flex-1 overflow-y-auto custom-scrollbar">
          <div className={cn("space-y-8", isExpanded ? "block" : "hidden")}>
            <SidebarProjects
              workspaces={projects}
              expandedWorkspace={expandedWorkspace}
              activeChatId={activeChatId}
              onToggleWorkspace={handleToggleWorkspace}
              onSelectChat={onSelectChat}
              onRenameChat={onRenameChat}
              onRenameProject={onRenameProject}
              onConfirmDeleteChat={onConfirmDeleteChat}
              onConfirmDeleteProject={onConfirmDeleteProject}
              onNotify={onNotify}
            />
            <SidebarChatHistory
              chats={chats}
              activeChatId={activeChatId}
              onSelectChat={onSelectChat}
              onRenameChat={onRenameChat}
              onConfirmDeleteChat={onConfirmDeleteChat}
              onNotify={onNotify}
            />
          </div>

          {!isExpanded && (
            <div className="flex flex-col items-center gap-4 py-4" />
          )}
        </div>

        <div>
          <SidebarUserMenu
            isExpanded={isExpanded}
            theme={theme}
            setTheme={setTheme}
            onLogout={onLogout}
            onOpenSettings={onOpenSettings}
          />
        </div>
      </aside>

      <CreateProjectModal
        isOpen={isCreateProjectOpen}
        onClose={() => setIsCreateProjectOpen(false)}
        onCreate={onCreateProject}
      />
    </>
  );
}
