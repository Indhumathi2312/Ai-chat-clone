"use client";

import React, { useId } from "react";
import { cn } from "@/lib/utils";

export interface ToggleProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size" | "type"> {
  size?: "sm" | "md";
  label?: string;
}

export function Toggle({
  size = "sm",
  className,
  label,
  ...props
}: ToggleProps) {
  const id = useId();

  return (
    <label
      htmlFor={id}
      className={cn(
        "flex max-w-fit cursor-pointer items-center gap-2 select-none",
        props.disabled && "cursor-not-allowed"
      )}
    >
      <div className="relative">
        <input
          type="checkbox"
          id={id}
          className={cn("peer sr-only", className)}
          {...props}
        />
        <div
          className={cn(
            "peer-checked:bg-toggle-active-background peer-focus:ring-toggle-active-background/20 rounded-full bg-toggle-default-background peer-focus:ring-4 peer-disabled:bg-toggle-disabled-background transition-colors",
            size === "sm" ? "h-5 w-9" : "h-6 w-11"
          )}
        />
        <div
          className={cn(
            "absolute top-1/2 left-0.5 flex -translate-y-1/2 items-center justify-center rounded-full bg-toggle-ball-background peer-disabled:bg-toggle-disabled-foreground shadow-sm transition-all duration-200 ease-in-out peer-checked:left-[calc(100%-0.125rem)] peer-checked:-translate-x-full",
            size === "sm" ? "size-4" : "size-5"
          )}
        />
      </div>
      {label && (
        <span
          className={cn(
            "text-sm font-medium text-text-50",
            props.disabled && "text-text-200"
          )}
        >
          {label}
        </span>
      )}
    </label>
  );
}
