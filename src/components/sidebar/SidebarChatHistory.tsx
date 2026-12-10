"use client";

import React from "react";
import { MOVE_TARGET_PROJECTS, type ChatConversation } from "@/data/chats";
import {
  ChevronRightIcon,
  EditPencilIcon,
  FolderIcon,
  MoreVerticalIcon,
  ShareUploadIcon,
  TrashIcon,
} from "@/components/icons/Icons";
import {
  Dropdown,
  DropdownContent,
  DropdownItem,
  DropdownSubmenu,
  DropdownTrigger,
  dropdownStyles,
} from "@/components/ui/Dropdown";
import { cn } from "@/lib/utils";

interface SidebarChatHistoryProps {
  chats: ChatConversation[];
  activeChatId: string | null;
  onSelectChat: (id: string) => void;
  onRenameChat: (id: string, title: string) => void;
  onConfirmDeleteChat: (id: string, title: string) => void;
  onNotify?: (message: string) => void;
}

function ChatHistoryGroup({
  title,
  items,
  activeChatId,
  onSelectChat,
  onRenameChat,
  onConfirmDeleteChat,
  onNotify,
}: {
  title: string;
  items: ChatConversation[];
  activeChatId: string | null;
  onSelectChat: (id: string) => void;
  onRenameChat: (id: string, title: string) => void;
  onConfirmDeleteChat: (id: string, title: string) => void;
  onNotify?: (message: string) => void;
}) {
  return (
    <div>
      <h4 className="text-gray-400 mb-2 pl-3 text-xs font-medium uppercase tracking-wider">
        {title}
      </h4>
      <ul className="space-y-1">
        {items.map((chat) => (
          <li key={chat.id}>
            <div className="group relative">
              <button
                type="button"
                onClick={() => onSelectChat(chat.id)}
                className={cn(
                  "hover:bg-background-soft-200 font-normal text-text-100 relative inline-flex h-9 w-full items-center overflow-hidden rounded-lg p-3 pr-10 text-sm transition-colors cursor-pointer",
                  activeChatId === chat.id && "bg-background-soft-200"
                )}
              >
                <span className="relative z-10 font-normal line-clamp-1 text-left">
                  {chat.title}
                </span>
              </button>

              <div
                className="absolute top-1/2 right-2 -translate-y-1/2 opacity-0 transition-opacity group-hover:opacity-100"
                onClick={(e) => e.stopPropagation()}
              >
                <Dropdown>
                  <DropdownTrigger
                    aria-label={`${chat.title} options`}
                    className="text-text-100 hover:text-text-50 hover:bg-background-soft-300 data-pressed:bg-background-soft-300 data-pressed:text-text-50 flex items-center justify-center rounded-full p-1 outline-hidden transition-colors cursor-pointer"
                  >
                    <MoreVerticalIcon className="size-5" />
                  </DropdownTrigger>
                  <DropdownContent
                    placement="bottom start"
                    className={cn(
                      dropdownStyles.dropdown,
                      "w-48 overflow-visible shadow-md"
                    )}
                  >
                    <DropdownItem
                      onAction={() => onRenameChat(chat.id, chat.title)}
                      className={dropdownStyles.dropdownItem}
                    >
                      <EditPencilIcon className="size-4.5" />
                      <span>Rename</span>
                    </DropdownItem>
                    <DropdownSubmenu>
                      <DropdownItem className={dropdownStyles.dropdownItem}>
                        <FolderIcon className="size-4.5" />
                        <span>Move to project</span>
                        <ChevronRightIcon className="ml-auto size-4" />
                      </DropdownItem>
                      <DropdownContent
                        placement="right top"
                        className={cn(
                          dropdownStyles.dropdown,
                          "w-45 shadow-md"
                        )}
                      >
                        {MOVE_TARGET_PROJECTS.map((target) => (
                          <DropdownItem
                            key={target}
                            onAction={() =>
                              onNotify?.(`Moved "${chat.title}" to ${target}.`)
                            }
                            className={dropdownStyles.dropdownItem}
                          >
                            <FolderIcon className="size-4.5" />
                            <span>{target}</span>
                          </DropdownItem>
                        ))}
                      </DropdownContent>
                    </DropdownSubmenu>
                    <DropdownItem
                      onAction={() =>
                        onNotify?.(`Share link copied for "${chat.title}".`)
                      }
                      className={dropdownStyles.dropdownItem}
                    >
                      <ShareUploadIcon className="size-4.5" />
                      <span>Share</span>
                    </DropdownItem>
                    <DropdownItem
                      onAction={() => onConfirmDeleteChat(chat.id, chat.title)}
                      className={dropdownStyles.dropdownItem}
                    >
                      <TrashIcon className="size-4.5" />
                      <span>Delete</span>
                    </DropdownItem>
                  </DropdownContent>
                </Dropdown>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SidebarChatHistory({
  chats,
  activeChatId,
  onSelectChat,
  onRenameChat,
  onConfirmDeleteChat,
  onNotify,
}: SidebarChatHistoryProps) {
  const todayChats = chats.slice(0, 2);
  const yesterdayChats = chats.slice(2, 5);

  return (
    <div>
      {todayChats.length > 0 && (
        <div className="mb-6">
          <ChatHistoryGroup
            title="Today"
            items={todayChats}
            activeChatId={activeChatId}
            onSelectChat={onSelectChat}
            onRenameChat={onRenameChat}
            onConfirmDeleteChat={onConfirmDeleteChat}
            onNotify={onNotify}
          />
        </div>
      )}
      {yesterdayChats.length > 0 && (
        <ChatHistoryGroup
          title="Yesterday"
          items={yesterdayChats}
          activeChatId={activeChatId}
          onSelectChat={onSelectChat}
          onRenameChat={onRenameChat}
          onConfirmDeleteChat={onConfirmDeleteChat}
          onNotify={onNotify}
        />
      )}
    </div>
  );
}
