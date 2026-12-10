"use client";

import React from "react";
import { LogoutIcon, TrashIcon } from "@/components/icons/Icons";
import { Button } from "@/components/ui/Button";
import {
  ModalBody,
  ModalContent,
  ModalDescription,
  ModalFooter,
  ModalOverlayBackdrop,
  ModalTitle,
} from "@/components/ui/Modal";
import { cn } from "@/lib/utils";

interface ConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  description: string;
  confirmLabel: string;
  tone?: "danger" | "primary";
}

export function ConfirmModal({
  isOpen,
  onClose,
  onConfirm,
  title,
  description,
  confirmLabel,
  tone = "danger",
}: ConfirmModalProps) {
  const isDanger = tone === "danger";

  return (
    <ModalOverlayBackdrop
      isOpen={isOpen}
      onOpenChange={(open) => !open && onClose()}
      isDismissable
    >
      <ModalContent className="max-w-md mx-auto">
        <ModalBody className="text-center pt-8">
          <div
            className={cn(
              "mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full",
              isDanger
                ? "bg-red-100 text-red-600"
                : "bg-blue-100 text-blue-600"
            )}
          >
            {isDanger ? (
              <TrashIcon className="size-8" />
            ) : (
              <LogoutIcon className="size-8" />
            )}
          </div>
          <ModalTitle className="text-xl font-bold mb-2">{title}</ModalTitle>
          <ModalDescription className="text-gray-500">
            {description}
          </ModalDescription>
        </ModalBody>
        <ModalFooter className="flex gap-3">
          <Button
            appearance="outline"
            className="h-10 text-sm flex-1"
            onClick={onClose}
          >
            Cancel
          </Button>
          <Button
            variant={isDanger ? "danger" : "primary"}
            className={cn(
              "h-10 text-sm flex-1",
              isDanger
                ? "bg-alert-danger-button-background hover:bg-alert-danger-button-hover-background"
                : "bg-gray-800 hover:bg-gray-950 text-white"
            )}
            onClick={() => {
              onConfirm();
              onClose();
            }}
          >
            {confirmLabel}
          </Button>
        </ModalFooter>
      </ModalContent>
    </ModalOverlayBackdrop>
  );
}
