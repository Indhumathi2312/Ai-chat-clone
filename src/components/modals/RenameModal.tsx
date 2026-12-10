"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import {
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlayBackdrop,
  ModalTitle,
} from "@/components/ui/Modal";

interface RenameModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  placeholder: string;
  currentValue: string;
  onRename: (nextValue: string) => void;
}

function RenameModalForm({
  onClose,
  title,
  placeholder,
  currentValue,
  onRename,
}: Omit<RenameModalProps, "isOpen">) {
  const [value, setValue] = useState(currentValue);

  const handleSave = () => {
    const trimmed = value.trim();
    if (trimmed) {
      onRename(trimmed);
      onClose();
    }
  };

  return (
    <>
      <ModalHeader>
        <ModalTitle className="text-2xl">{title}</ModalTitle>
      </ModalHeader>
      <ModalBody>
        <div className="space-y-4 pt-2">
          <Input
            autoFocus
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder={placeholder}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleSave();
              }
            }}
          />
        </div>
      </ModalBody>
      <ModalFooter className="flex gap-3">
        <Button appearance="outline" onClick={onClose}>
          Cancel
        </Button>
        <Button
          onClick={handleSave}
          disabled={!value.trim()}
          className="bg-gray-800 hover:bg-gray-950 h-11"
        >
          Save
        </Button>
      </ModalFooter>
    </>
  );
}

export function RenameModal({
  isOpen,
  onClose,
  title,
  placeholder,
  currentValue,
  onRename,
}: RenameModalProps) {
  return (
    <ModalOverlayBackdrop
      isOpen={isOpen}
      onOpenChange={(open) => !open && onClose()}
      isDismissable
    >
      <ModalContent className="max-w-md mx-auto">
        {isOpen && (
          <RenameModalForm
            key={currentValue}
            onClose={onClose}
            title={title}
            placeholder={placeholder}
            currentValue={currentValue}
            onRename={onRename}
          />
        )}
      </ModalContent>
    </ModalOverlayBackdrop>
  );
}
