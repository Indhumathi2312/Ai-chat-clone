"use client";

import React from "react";
import { MenuHamburgerIcon } from "@/components/icons/Icons";
import { useTheme } from "@/components/providers/ThemeProvider";

interface MobileHeaderProps {
  onMenuClick: () => void;
}

export function MobileHeader({ onMenuClick }: MobileHeaderProps) {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  return (
    <header className="flex items-center justify-between border-b border-base-100 bg-background-50 p-4 lg:hidden">
      <img
        src={
          isDark
            ? "/images/logo/onyx-logo-white.svg"
            : "/images/logo/onyx-logo.svg"
        }
        alt="AIChat Logo"
        className="h-8 w-auto"
      />
      <div className="w-8" />
      <button
        type="button"
        onClick={onMenuClick}
        aria-label="Open menu"
        className="text-title-50 cursor-pointer p-1"
      >
        <MenuHamburgerIcon />
      </button>
    </header>
  );
}
